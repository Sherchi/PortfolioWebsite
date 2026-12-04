import type { Experience } from "@/components/ExperienceTimeline";

export type ExperienceProblem = {
  id: string;
  title: string;
  problem: string;
  contribution: string[];
  outcome: string;
  technologies: string;
};

export type TeachingCourse = {
  code: string;
  title: string;
  focus: string;
  responsibilities?: string[];
};

export type ExperienceEntry = Experience & {
  id: string;
  preview: string;
  details: {
    background: string[];
    problems: ExperienceProblem[];
    technologyUses: Array<{ tools: string; purpose: string }>;
    teaching?: {
      overview: string;
      courses: TeachingCourse[];
      responsibilities?: string[];
    };
  };
};

export const experiences: ExperienceEntry[] = [
  {
    id: "western",
    organization: "Western University",
    preview:
      "Automotive update-security research, plus teaching assistantships in Computer Graphics I and Operating Systems.",
    role: "Graduate Researcher and Teaching Assistant",
    period: "2024–2026",
    location: "London, Ontario",
    summary:
      "Built and evaluated OTA-Sentinel, a static anomaly-screening framework for automotive software updates, while working as a Teaching Assistant for CS3388 and CS3305 in the Department of Computer Science.",
    contributions: [
      "Built Python workflows for collecting, preparing, and extracting static features from vendor IVI and Android Automotive update files.",
      "Compared classical, generative, and domain-adaptive anomaly-detection approaches using benign training data.",
      "Evaluated malware, controlled file modifications, cross-domain transfer, limited-support adaptation, runtime cost, and feature importance.",
      "Served as a Teaching Assistant for CS3388 — Computer Graphics I and CS3305 — Operating Systems.",
    ],
    technologies:
      "Python / PyTorch / TensorFlow / scikit-learn / NumPy / pandas / HDF5 / Captum / Matplotlib / Seaborn",
    accent: "lime",
    details: {
      background: [
        "Automotive infotainment systems contain applications, libraries, configuration files, and other software that manufacturers distribute through over-the-air updates. Signatures and integrity checks establish that a package came from an authorized source and was not altered in transit. They do not, by themselves, establish that every file inside an authorized package is benign.",
        "The research addressed that gap with a content-screening step before installation. A major constraint was the scarcity of labelled malicious automotive OTA packages. Instead of relying on a conventional supervised malware dataset, I built a framework that learns normal characteristics from legitimate update files and evaluates suspicious deviations.",
        "I used real vendor Linux-based IVI contents and Android Automotive OS build outputs. External Linux ELF and Android APK malware, along with deliberately modified benign files, provided evaluation inputs to address the scarcity of real compromised OTA packages.",
      ],
      problems: [
        {
          id: "ota-data-pipeline",
          title: "Turning real update contents into comparable model inputs",
          problem:
            "Vendor infotainment packages and Android Automotive builds contain different file types, sizes, and byte distributions. A model comparison would be difficult to interpret if each detector saw a different representation or if feature extraction had to be repeated independently for every experiment.",
          contribution: [
            "Built Python data-processing and feature-extraction workflows for the two software environments, including organizing extracted files and preparing reusable feature datasets.",
            "Represented files using size, entropy, a byte histogram, and byte 3-gram information. The main representation contained 298 features; I also investigated a hash-binned alternative.",
            "Used HDF5-backed feature stores and hash-based lookups to organize the data used for model training, adaptation, calibration, and testing.",
          ],
          outcome:
            "Established a common input pipeline for comparing detectors and investigating how changes to the representation affected performance and preprocessing cost.",
          technologies: "Python / NumPy / pandas / HDF5 / static byte-level analysis",
        },
        {
          id: "ota-model-comparison",
          title: "Testing detection quality beyond a single favourable benchmark",
          problem:
            "A detector can perform well on one software distribution or anomaly mixture and still struggle when the normal environment changes or anomalies become rare. A single model score would not explain whether the approach was useful across the conditions relevant to OTA screening.",
          contribution: [
            "Compared PCA, Isolation Forest, one-class SVM, variational autoencoders, and f-AnoGAN on the static feature representation.",
            "Evaluated Linux ELF malware, Android APK malware, and controlled salt- and patch-style modifications to legitimate files.",
            "Examined F1, AUROC, AUPRC, and computational cost across different anomaly conditions and software environments.",
          ],
          outcome:
            "Documented the dependence of detection performance on the OTA environment and anomaly prevalence, including limitations in low-anomaly settings. The evaluation positioned content screening as an additional signal alongside existing OTA trust checks.",
          technologies: "scikit-learn / PyTorch / TensorFlow / anomaly-detection evaluation",
        },
        {
          id: "ota-adaptation",
          title: "Separating cross-domain transfer from limited-support adaptation",
          problem:
            "Normal files from one OTA environment can appear unusual to a detector trained on another. Adapting a detector also becomes harder when only a small benign sample is available and no labelled target-domain malware can be used for training.",
          contribution: [
            "Compared same-environment and cross-environment training and testing to study how well models transferred between Linux-based IVI and Android Automotive data.",
            "Investigated Reptile-based initialization for an autoencoder and compared adaptation against a small autoencoder trained from scratch.",
            "Separated benign support, calibration, and test samples for adaptation experiments. The Reptile evaluation used held-out benign samples from OTA families represented during meta-training.",
          ],
          outcome:
            "Compared adaptation directly against the SmallAE baseline to assess the additional value and limitations of meta-learning in the evaluated settings.",
          technologies: "PyTorch / Reptile / autoencoders / benign-only calibration",
        },
        {
          id: "ota-interpretability",
          title: "Understanding what the models relied on and what the features cost",
          problem:
            "Good aggregate detection scores do not show whether a model uses useful byte-level structure or mostly depends on simpler cues such as size and entropy. More elaborate features can also add extraction cost without improving detection.",
          contribution: [
            "Applied Captum Integrated Gradients to the Reptile autoencoder and summarized attribution by feature group.",
            "Ran size and entropy ablations and compared the main feature representation with hash-binned 3-grams.",
            "Measured preprocessing costs and analysed the detection results alongside the attribution and ablation experiments.",
          ],
          outcome:
            "Showed that size and entropy dominated attribution in the main representation, while hash binning changed model reliance and was accompanied by poorer detection results. This made the limitations of the representation and the performance/cost trade-offs more explicit.",
          technologies: "Captum / Integrated Gradients / feature ablation / Matplotlib / Seaborn",
        },
      ],
      technologyUses: [
        {
          tools: "Python, NumPy, pandas, and HDF5",
          purpose:
            "Prepared and analysed file-level data, extracted static representations, and organized reusable feature stores for the experiment pipeline.",
        },
        {
          tools: "scikit-learn",
          purpose:
            "Implemented classical comparison models such as PCA, Isolation Forest, and one-class SVM, along with their preprocessing and scoring workflows.",
        },
        {
          tools: "PyTorch and TensorFlow",
          purpose:
            "Used neural-network tooling across the model experiments. The Reptile autoencoder and Captum attribution analysis used the PyTorch ecosystem.",
        },
        {
          tools: "Captum, Matplotlib, and Seaborn",
          purpose:
            "Investigated feature importance and communicated model behaviour, experimental comparisons, and limitations through plots and analysis.",
        },
      ],
      teaching: {
        overview:
          "Alongside the research, I was a Teaching Assistant for two undergraduate computer science courses: CS3388 — Computer Graphics I and CS3305 — Operating Systems.",
        courses: [
          {
            code: "CS3388",
            title: "Computer Graphics I",
            focus:
              "The foundations of computer graphics: linear algebra, 2D and 3D transformations, viewing and projection, clipping, visibility, and the rendering pipeline, with OpenGL-based programming.",
          },
          {
            code: "CS3305",
            title: "Operating Systems",
            focus:
              "Operating-system structure, processes and threads, inter-process communication, scheduling, synchronization, memory management, file systems, concurrency, and deadlock.",
          },
        ],
      },
    },
  },
  {
    id: "intellijoint",
    organization: "Intellijoint Surgical",
    preview:
      "React and Spring Boot product development: image-based planning workflows, four-level case sharing, concurrent access, and reusable API protections.",
    role: "Full-stack Developer",
    period: "Apr 2022–Aug 2023",
    location: "Kitchener, Ontario",
    summary:
      "Worked across the React frontend and Java/Spring Boot backend of Intellijoint VIEW, delivering more than 100 development tickets while collaborating with three developers and two QA testers.",
    contributions: [
      "Built reusable React controls, context menus, read-only states, keyboard shortcuts, and image-oriented planning workflows.",
      "Implemented case sharing with four permission levels and concurrent access for up to ten users per surgical case.",
      "Created a reusable Spring Boot framework for rate limiting and request-size enforcement across more than 40 REST endpoints.",
      "Added Jest and Spring Test coverage for every ticket, component, and API endpoint I delivered.",
    ],
    technologies:
      "React / JavaScript / Java / Spring Boot / REST APIs / SQL / Jest / Spring Test / AWS / Terraform",
    accent: "violet",
    details: {
      background: [
        "Intellijoint VIEW is a web-based preoperative planning application. My work supported hip-replacement planning workflows in which clinicians work with X-ray images, anatomical measurements, and implant templates before surgery.",
        "This combined several software concerns: image-oriented controls needed to behave consistently across different dimensions and scales; shared cases needed controlled access; multiple users could need the same case at once; and the REST API needed protections that could be maintained as the application grew.",
        "I contributed within an existing product and engineering team. The work ranged from small reusable frontend controls and bug fixes to shared-case functionality, backend protections, and the automated tests needed to support those changes.",
      ],
      problems: [
        {
          id: "planning-workflows",
          title: "Building controls for image-based surgical planning",
          problem:
            "A planning application needs more than standard form fields. Users interact with images, measurements, and templates, and the available actions depend on the current workflow and whether the case is editable. Imported X-rays can also differ in their dimensions and scale.",
          contribution: [
            "Developed reusable React text inputs, context menus, keyboard shortcuts, and read-only states for the planning application.",
            "Worked on planning behaviour involving X-ray dimensions and scales, including the calibration-ball reference used when scaling imported images.",
            "Implemented product features and fixed bugs while keeping the controls usable within the existing planning workflows.",
          ],
          outcome:
            "Delivered reusable frontend behaviour for image-based planning and controlled editing that could be used across the application's workflows.",
          technologies: "React / JavaScript / image-oriented UI workflows / Jest",
        },
        {
          id: "case-permissions",
          title: "Sharing cases without giving every user the same access",
          problem:
            "Making a surgical case available to another person also requires deciding what that person may do with it. The application had to account for user and hospital permissions, with editing and read-only behaviour fitting the sharing rules.",
          contribution: [
            "Designed and implemented case-sharing functionality with four permission levels.",
            "Worked with user- and hospital-related permission requirements across the full-stack application.",
            "Built frontend states, including read-only views, that supported controlled access to planning data.",
          ],
          outcome:
            "Supported collaboration through explicit permission levels, with the available case actions reflecting the participant's access.",
          technologies: "React / Java / Spring Boot / REST APIs / permission-based access",
        },
        {
          id: "concurrent-cases",
          title: "Supporting multiple users on the same surgical case",
          problem:
            "Once cases can be shared, the application cannot assume that only one person will have a case open. Simultaneous viewing and updates introduce shared-state concerns that do not exist in a purely single-user planning workflow.",
          contribution: [
            "Implemented concurrent-access functionality supporting up to ten users per surgical case.",
            "Worked on simultaneous case access and updates within the shared planning workflow, across the React client and Java backend.",
          ],
          outcome:
            "Enabled the application to support a collaborative case workflow with multiple concurrent users. This work was separate from deciding which permissions each participant held.",
          technologies: "React / Java / Spring Boot / shared application state / REST APIs",
        },
        {
          id: "api-protections",
          title: "Turning penetration-test findings into reusable API protections",
          problem:
            "Excessive request rates and oversized requests can consume application resources. Addressing these concerns independently in every endpoint would make protection harder to maintain and easier to apply inconsistently as new endpoints were added.",
          contribution: [
            "Created a configurable Spring Boot framework for API rate limiting and request-size enforcement in response to penetration-testing concerns.",
            "Used an annotation-based approach so limits could be applied to existing and future endpoints without duplicating the protection logic in each handler.",
            "Applied the framework across more than 40 REST endpoints.",
          ],
          outcome:
            "Provided a reusable way to apply request protections across the API and extend the configuration to new endpoints as the product evolved.",
          technologies: "Java / Spring Boot / annotations / REST APIs / Spring Test",
        },
        {
          id: "product-testing",
          title: "Delivering product changes with regression coverage",
          problem:
            "Changes to controls, permissions, shared-case behaviour, or request handling can affect existing workflows. The team needed automated checks as well as QA review to support repeated feature delivery and bug fixing.",
          contribution: [
            "Created and maintained frontend tests with Jest and backend tests with Spring Test.",
            "Added test coverage for every development ticket, React component, and API endpoint I delivered.",
            "Collaborated with three developers and two QA testers while completing more than 100 development tickets.",
          ],
          outcome:
            "Made regression coverage part of delivering the frontend and backend features I contributed.",
          technologies: "Jest / Spring Test / React / Java / team-based product development",
        },
      ],
      technologyUses: [
        {
          tools: "React and JavaScript",
          purpose:
            "Reusable controls, context menus, keyboard shortcuts, read-only behaviour, and the client side of image-based and shared-case workflows.",
        },
        {
          tools: "Java, Spring Boot, and REST APIs",
          purpose:
            "Backend product features and the reusable rate/request-size protection framework, including annotation-based configuration across endpoints.",
        },
        {
          tools: "Jest and Spring Test",
          purpose:
            "Automated coverage for the frontend components and backend endpoints I implemented or changed.",
        },
        {
          tools: "AWS and Terraform",
          purpose:
            "Cloud and infrastructure tooling used by the team around the production application.",
        },
      ],
    },
  },
  {
    id: "ge",
    organization: "GE Grid Solutions",
    preview:
      "Automated firmware validation for substation protection relays, a test/report tool supporting 370+ procedures, SCADA protocols, and .NET integration.",
    role: "Software Engineer",
    period: "Apr 2019–Aug 2019",
    location: "Markham, Ontario",
    summary:
      "Expanded automated firmware testing for substation protection relays and improved the software used to run recurring validation procedures and generate reports across multiple relay models.",
    contributions: [
      "Extended relay-specific automated verification using VBA test arrays.",
      "Enhanced a universal testing and report-generation application used for more than 370 recurring firmware-validation procedures.",
      "Tested communications and security-related behaviour in SCADA environments using IEC 61850, Modbus, and TCP/IP.",
      "Ported open-source C#, C++, and Java libraries into the existing Visual Basic/.NET tooling environment.",
    ],
    technologies:
      "VBA / Visual Basic / .NET / C# / C++ / Java / IEC 61850 / Modbus / TCP/IP / SCADA",
    accent: "amber",
    details: {
      background: [
        "Substation protection relays are part of the software-controlled equipment used in electrical-grid protection and monitoring. Their firmware and communications need to be validated across supported device models and software changes, including their interaction with SCADA systems.",
        "The engineering team had recurring verification procedures and an existing application for testing and report generation. Repeating that work across different relays created an opportunity to reduce manual effort through reusable automation and improve compatibility with the existing test environment.",
      ],
      problems: [
        {
          id: "relay-automation",
          title: "Reducing repeated manual firmware-verification work",
          problem:
            "Firmware validation involves repeating checks after software changes and across supported relay models. A repeatable test sequence is more useful than redoing each step manually, especially when model-specific differences also need to be accounted for.",
          contribution: [
            "Expanded the existing automated firmware-testing suite for substation protection relays.",
            "Created and extended relay-specific VBA test arrays to automate recurring verification work.",
            "Worked with the communication and security-related functions that the validation procedures exercised.",
          ],
          outcome:
            "Reduced the manual work required for future testing and supported repeatable verification across multiple relay models.",
          technologies: "VBA / test arrays / firmware validation / relay-specific automation",
        },
        {
          id: "test-reports",
          title: "Improving the shared testing and report-generation application",
          problem:
            "A collection of individual test procedures still needs software to support the overall validation workflow and make the results usable. The existing tool had to serve recurring procedures across different relay configurations rather than a single isolated test.",
          contribution: [
            "Enhanced a universal testing and report-generation application used for more than 370 recurring firmware-validation procedures.",
            "Contributed to the tool's compatibility with supported relay models and the engineering team's existing workflow.",
          ],
          outcome:
            "Improved an established shared tool and reduced repeated manual effort and resource use across the recurring validation process.",
          technologies: "Visual Basic / .NET / automated test tooling / report generation",
        },
        {
          id: "relay-communications",
          title: "Validating relay communications in a SCADA environment",
          problem:
            "A relay's software must work with the communication conventions used by the surrounding substation environment. Device behaviour and protocol interactions need to be examined together; a successful standalone function does not establish that the communication workflow behaves as expected.",
          contribution: [
            "Tested relay communications using IEC 61850, Modbus, and TCP/IP in SCADA-related validation work.",
            "Worked on communication and security functionality across multiple supported relay models.",
            "Investigated compatibility and network-security issues and communicated technical findings within the engineering workflow.",
          ],
          outcome:
            "Supported validation of the connection between device firmware and its networked operating environment, alongside the broader automation work.",
          technologies: "IEC 61850 / Modbus / TCP/IP / SCADA / firmware testing",
        },
        {
          id: "library-porting",
          title: "Adapting existing libraries to the test platform",
          problem:
            "Useful protocol and device-support code was available in different implementation languages, while the validation application had its own existing tooling environment. Reusing that functionality required compatibility work rather than assuming the original libraries could be used unchanged.",
          contribution: [
            "Ported open-source C#, C++, and Java libraries to work within the existing Visual Basic/.NET environment.",
            "Used that integration work to improve compatibility with the validation codebase and supported relay models.",
          ],
          outcome:
            "Made existing library functionality usable within the team's established testing tools instead of requiring a separate workflow for each implementation language.",
          technologies: "C# / C++ / Java / Visual Basic / .NET / library integration",
        },
      ],
      technologyUses: [
        {
          tools: "VBA",
          purpose:
            "Relay-specific test arrays and automation for recurring firmware-verification procedures.",
        },
        {
          tools: "Visual Basic and .NET",
          purpose:
            "The existing test-tool environment targeted by the compatibility and library-porting work.",
        },
        {
          tools: "C#, C++, and Java",
          purpose:
            "Implementation languages of the open-source libraries adapted for use in the validation platform.",
        },
        {
          tools: "IEC 61850, Modbus, TCP/IP, and SCADA",
          purpose:
            "Communication standards and the substation-monitoring context exercised by the relay tests.",
        },
      ],
    },
  },
];
