"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { ProjectPreview } from "@/data/projectPreviews";
import { ProjectDetailsButton } from "./ProjectDetails";
import styles from "./styles/ProjectGallery.module.css";

const DRAG_SPEED = 2;
const DRAG_FOLLOW_DELAY_MS = 100;

function getSlides(viewport: HTMLDivElement) {
  return Array.from(
    viewport.querySelectorAll<HTMLLIElement>("[data-project-slide]"),
  );
}

function getPositions(viewport: HTMLDivElement) {
  const maximum = Math.max(
    0,
    viewport.scrollWidth - viewport.clientWidth,
  );

  return getSlides(viewport).map((slide) => {
    const centered =
      slide.offsetLeft +
      slide.clientWidth / 2 -
      viewport.clientWidth / 2;

    return Math.max(0, Math.min(centered, maximum));
  });
}

function nearestPosition(positions: number[], scrollLeft: number) {
  return positions.reduce(
    (nearest, position, index) =>
      Math.abs(position - scrollLeft) <
      Math.abs(positions[nearest] - scrollLeft)
        ? index
        : nearest,
    0,
  );
}

export default function ProjectGallery({
  items,
}: {
  items: ProjectPreview[];
}) {
  const id = useId();
  const viewportId = id + "-projects";

  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    x: number;
    left: number;
  } | null>(null);

  const followRef = useRef({
    target: 0,
    position: 0,
    time: 0,
    frame: null as number | null,
  });

  const [navigation, setNavigation] = useState({
    index: 0,
    previous: false,
    next: items.length > 1,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const follow = followRef.current;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    function update() {
      frame = 0;
      if (!viewport) return;

      const maximum = Math.max(
        0,
        viewport.scrollWidth - viewport.clientWidth,
      );
      const left = Math.max(
        0,
        Math.min(viewport.scrollLeft, maximum),
      );

      const next = {
        index: nearestPosition(getPositions(viewport), left),
        previous: left > 1,
        next: left < maximum - 1,
      };

      setNavigation((current) =>
        current.index === next.index &&
        current.previous === next.previous &&
        current.next === next.next
          ? current
          : next,
      );

      for (const slide of getSlides(viewport)) {
        const image = slide.querySelector<HTMLImageElement>(
          "[data-project-parallax]",
        );
        const media = image?.parentElement;

        if (!image || !media) continue;

        if (motionPreference.matches) {
          image.style.removeProperty("--project-pan");
          continue;
        }

        const progress = Math.max(
          0,
          Math.min(
            1,
            (left + viewport.clientWidth - slide.offsetLeft) /
              (viewport.clientWidth + slide.clientWidth),
          ),
        );

        const overscan = Math.max(
          0,
          image.clientWidth - media.clientWidth,
        );

        image.style.setProperty(
          "--project-pan",
          (-overscan * (1 - progress)).toFixed(2) + "px",
        );
      }
    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);

    for (const slide of getSlides(viewport)) {
      observer.observe(slide);
    }

    viewport.addEventListener("scroll", schedule, {
      passive: true,
    });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);

      if (follow.frame !== null) {
        window.cancelAnimationFrame(follow.frame);
      }

      follow.frame = null;
      observer.disconnect();
      viewport.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", schedule);
    };
  }, [items]);

  function stopFollowing() {
    const follow = followRef.current;

    if (follow.frame !== null) {
      window.cancelAnimationFrame(follow.frame);
    }

    follow.frame = null;
  }

  function animateFollow(time: number) {
    const viewport = viewportRef.current;
    const follow = followRef.current;

    if (!viewport) {
      follow.frame = null;
      return;
    }

    const maximum = Math.max(
      0,
      viewport.scrollWidth - viewport.clientWidth,
    );
    const target = Math.max(
      0,
      Math.min(follow.target, maximum),
    );

    const elapsed = Math.max(0, time - follow.time);
    follow.time = time;

    const amount =
      1 - Math.exp(-elapsed / DRAG_FOLLOW_DELAY_MS);

    follow.position = Math.max(
      0,
      Math.min(follow.position, maximum),
    );
    follow.position += (target - follow.position) * amount;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      reducedMotion ||
      Math.abs(target - follow.position) < 0.5
    ) {
      viewport.scrollTo({
        left: target,
        behavior: "instant",
      });

      follow.position = target;
      follow.frame = null;
      return;
    }

    viewport.scrollTo({
      left: follow.position,
      behavior: "instant",
    });

    follow.frame = window.requestAnimationFrame(animateFollow);
  }

  function goTo(index: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    stopFollowing();

    const positions = getPositions(viewport);
    const target = Math.max(
      0,
      Math.min(index, positions.length - 1),
    );

    viewport.scrollTo({
      left: positions[target] ?? 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  function step(direction: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    goTo(
      nearestPosition(
        getPositions(viewport),
        viewport.scrollLeft,
      ) + direction,
    );
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.target !== event.currentTarget ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

    if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight"
    ) {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    } else if (
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      goTo(event.key === "Home" ? 0 : items.length - 1);
    }
  }

  function startDrag(
    event: PointerEvent<HTMLDivElement>,
  ) {
    stopFollowing();

    if (
      event.pointerType === "touch" ||
      event.button !== 0 ||
      !event.isPrimary
    ) {
      return;
    }

    if (
      !(event.target instanceof Element) ||
      !event.target.closest("[data-project-media]")
    ) {
      return;
    }

    const viewport = event.currentTarget;

    viewport.scrollTo({
      left: viewport.scrollLeft,
      behavior: "instant",
    });

    if (
      !event.altKey &&
      event.target instanceof Element &&
      event.target.closest(
        "p, h1, h2, h3, h4, h5, h6, figcaption"
      )
    ) {
      return;
    }

    event.preventDefault();
    viewport.blur();
    viewport.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      left: viewport.scrollLeft,
    };

    viewport.dataset.dragging = "true";
  }

  function moveDrag(
    event: PointerEvent<HTMLDivElement>,
  ) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    event.preventDefault();

    const viewport = event.currentTarget;
    const target = Math.max(
      0,
      Math.min(
        viewport.scrollWidth - viewport.clientWidth,
        drag.left + (drag.x - event.clientX) * DRAG_SPEED,
      ),
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (DRAG_FOLLOW_DELAY_MS <= 0 || reducedMotion) {
      stopFollowing();

      viewport.scrollTo({
        left: target,
        behavior: "instant",
      });

      return;
    }

    const follow = followRef.current;
    follow.target = target;

    if (follow.frame === null) {
      follow.position = viewport.scrollLeft;
      follow.time = window.performance.now();
      follow.frame =
        window.requestAnimationFrame(animateFollow);
    }
  }

  function endDrag(
    event: PointerEvent<HTMLDivElement>,
  ) {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    if (event.type !== "pointerup") {
      stopFollowing();
    }

    dragRef.current = null;
    delete event.currentTarget.dataset.dragging;

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.toolbar}>
        <div className={styles.navigation}>
          <p
            className={styles.position}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className={styles.srOnly}>Project </span>
            {navigation.index + 1} / {items.length}
          </p>

          <button
            type="button"
            className={styles.control}
            aria-label="Previous project"
            aria-controls={viewportId}
            disabled={!navigation.previous}
            onClick={() => step(-1)}
          >
            Previous
          </button>

          <button
            type="button"
            className={styles.control}
            aria-label="Next project"
            aria-controls={viewportId}
            disabled={!navigation.next}
            onClick={() => step(1)}
          >
            Next
          </button>
        </div>
      </div>

      <div
        id={viewportId}
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        onKeyDown={handleKeyDown}
        onWheel={stopFollowing}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <ul className={styles.track}>
          {items.map((project) => (
            <li
              key={project.id}
              className={styles.slide}
              data-project-slide
            >
              <article
                id={"project-" + project.id}
                aria-labelledby={id + "-" + project.id}
              >
                <figure className={styles.figure}>
                  <div
                    className={styles.media}
                    data-project-media
                    data-fit={project.image.fit}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 760px) 85vw, (max-width: 1240px) 58vw, 680px"
                      draggable={false}
                      onDragStart={(event) =>
                        event.preventDefault()
                      }
                      data-project-parallax={
                        project.image.fit === "cover"
                          ? "true"
                          : undefined
                      }
                      className={styles.image}
                    />
                  </div>

                  <figcaption className={styles.caption}>
                    {project.image.caption}
                  </figcaption>
                </figure>

                <div className={styles.copy}>
                  <p className={styles.meta}>
                    {project.category}
                  </p>

                  <h3
                    id={id + "-" + project.id}
                    className={styles.title}
                  >
                    {project.title}
                  </h3>

                  {project.deck && (
                    <p className={styles.deck}>
                      {project.deck}
                    </p>
                  )}

                  <p className={styles.description}>
                    {project.description}
                  </p>

                  <p className={styles.tools}>
                    {project.technologies}
                  </p>

                  {project.action.projectId ? (
                    <ProjectDetailsButton
                      className={styles.projectLink}
                      projectId={project.action.projectId}
                    >
                      {project.action.label}
                    </ProjectDetailsButton>
                  ) : (
                    <Link
                      className={styles.projectLink}
                      href={project.action.href}
                    >
                      {project.action.label}
                    </Link>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}