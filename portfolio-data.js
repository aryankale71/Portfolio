/**
 * ==========================================================================
 * ARYAN ANAND KALE — PORTFOLIO CONTENT CONFIGURATION
 * Edit any field below to personalize your portfolio website.
 * ==========================================================================
 */

window.PORTFOLIO_DATA = {
  brand: {
    firstName: 'Aryan Anand',
    lastName: 'Kale',
    heroLine1: 'ARYAN ANAND',
    heroLine2: 'KALE',
    eyebrow: 'Architecture Portfolio',
    discipline: 'Architect · India',
    heroImage: 'assets/hero-architecture.jpg',
    portraitImage: 'assets/about-portrait.jpg',
    copyright: '© 2026 · ARCHITECTURE PORTFOLIO · INDIA'
  },

  about: {
    label: 'About Me',
    fullName: 'Aryan Anand Kale',
    tagline: 'B.Arch Graduate & Aspiring Architect',
    lead:
      'Designing human-centered spaces where natural light, honest materiality, and contextual craft converge into enduring architecture.',
    paragraphs: [
      'I am an architecture graduate focused on climate-responsive residential, civic, and interior design. My work explores how local craft, passive environmental strategies, and spatial clarity shape memorable everyday experiences.',
      'From early hand-drawn concept diagrams and physical timber study models to BIM coordination and photorealistic visualization, I approach every studio and built commission with rigor and curiosity.'
    ],
    details: [
      { icon: '◈', key: 'Email', value: 'aryan.kale@example.com' },
      { icon: '◉', key: 'Phone', value: '+91 98XXX XXXXX' },
      { icon: '◎', key: 'Location', value: 'Maharashtra, India' },
      { icon: '◆', key: 'Degree', value: 'Bachelor of Architecture (B.Arch)' },
      { icon: '✦', key: 'College', value: 'School of Architecture (Update College)' },
      { icon: '◍', key: 'Languages', value: 'English, Marathi, Hindi' },
      { icon: '◈', key: 'Internship', value: '6 Months Architectural Studio Practice' },
      { icon: '◉', key: 'Awards', value: 'NASA Design Competition Finalist' },
      { icon: '◎', key: 'Interests', value: 'Model Making, Sketching, Photography' }
    ]
  },

  awards: [
    {
      badge: 'Shortlisted · Top 10',
      year: '2024',
      title: 'NASA Reuben’s Trophy Architectural Exhibition',
      org: 'National Association of Students of Architecture'
    },
    {
      badge: 'Special Mention',
      year: '2023',
      title: 'ANDC — Adaptive Urban Commons Design Challenge',
      org: 'Annual NASA Design Competition'
    },
    {
      badge: 'Studio Honor',
      year: '2023',
      title: 'Best Climate-Responsive Housing Studio Project',
      org: 'Academic Design Jury Recognition'
    },
    {
      badge: 'Citation',
      year: '2022',
      title: 'Vernacular Material Documentation & Craft Study',
      org: 'Regional Architecture Symposium'
    }
  ],

  projectsIntro:
    'A curated selection of academic studios, urban design inquiries, and spatial interiors spanning 2021–2026. Select any project below to inspect sheets and drawings.',

  projects: [
    {
      num: '01',
      eyebrow: 'Project · 01',
      title: 'Courtyard Residence in Laterite & Teak',
      type: 'Residential',
      year: '2025',
      summary:
        'A multi-generational family home organized around a shaded central rain courtyard, using load-bearing laterite masonry, deep timber verandas, and cross-ventilated living pavilions.',
      deliverables: [
        'Site Climate & Sun-Path Analysis',
        'Space Planning & Courtyard Zoning',
        'Working Drawings & Wall Sections',
        '3D Visualization & Material Boards'
      ],
      tags: ['420 sq.m', 'Passive Cooling', 'AutoCAD · SketchUp · Lumion'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET A-101 · SITE & COURTYARD PLAN',
          scale: 'Scale 1:100',
          title: 'Ground Level Pavilion & Rainwater Court',
          caption:
            'Living, dining, and stepped veranda zones wrap around a 6m × 6m planted microclimate court that cools incoming monsoon breezes.'
        },
        {
          code: 'SHEET A-201 · LONGITUDINAL SECTION',
          scale: 'Scale 1:50',
          title: 'Clerestory Stack Ventilation & Louver Section',
          caption:
            'Double-height clerestory monitors exhaust warm air while deep pitched Mangalore-tile eaves protect laterite walls from heavy rain.'
        },
        {
          code: 'SHEET A-301 · MATERIAL & DETAIL BOARD',
          scale: 'Scale 1:20',
          title: 'Dressed Laterite, Reclaimed Teak & Oxide Flooring',
          caption:
            'Locally quarried laterite blocks paired with lime mortar, reclaimed Burma teak joinery, and hand-troweled charcoal oxide floors.'
        }
      ]
    },
    {
      num: '02',
      eyebrow: 'Project · 02',
      title: 'Civic Crafts & Cultural Commons',
      type: 'Public / Cultural',
      year: '2024',
      summary:
        'A public exhibition, artisan workshop, and amphitheater precinct designed to bridge traditional regional craftsmanship with contemporary community gathering.',
      deliverables: [
        'Urban Edge & Pedestrian Flow Study',
        'Modular Timber Truss Roof System',
        'Exhibition Gallery Lighting Strategy',
        'Physical Study Models & Renders'
      ],
      tags: ['3,800 sq.m', 'Timber Span', 'Revit · Rhino · Enscape'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET C-101 · URBAN MASTERPLAN',
          scale: 'Scale 1:250',
          title: 'Stepped Plaza & Artisan Courtyard Spine',
          caption:
            'Permeable pedestrian arcade links the street edge to shaded craft workshops, stepped amphitheater seating, and a riverfront overlook.'
        },
        {
          code: 'SHEET C-201 · ROOF STRUCTURE',
          scale: 'Scale 1:100',
          title: 'Glulam Truss & Perforated Brick Screen',
          caption:
            'Filtered north daylight illuminates gallery halls without direct solar heat gain.'
        }
      ]
    },
    {
      num: '03',
      eyebrow: 'Project · 03',
      title: 'Atelier & Boutique Studio Interior',
      type: 'Interior',
      year: '2024',
      summary:
        'Adaptive reuse of an industrial warehouse bay into a tranquil architectural studio and material library featuring lime-plastered partitions and bespoke birch plywood joinery.',
      deliverables: [
        'Interior Partition & Mezzanine Layout',
        'Bespoke Furniture & Millwork Details',
        'Acoustic & Lighting Plan',
        'Material & Finish Specifications'
      ],
      tags: ['260 sq.m', 'Adaptive Reuse', 'SketchUp · V-Ray · Photoshop'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET I-101 · INTERIOR PLAN',
          scale: 'Scale 1:50',
          title: 'Studio Desk Zone, Library & Critique Alcove',
          caption:
            'Custom monolithic display table anchors the sample archive alongside quiet acoustic work pods.'
        },
        {
          code: 'SHEET I-201 · MILLWORK ELEVATIONS',
          scale: 'Scale 1:20',
          title: 'Modular Birch Shelving & Brass Hardware',
          caption:
            'Dry-jointed timber cabinetry allows effortless reconfiguration as project archives expand.'
        }
      ]
    },
    {
      num: '04',
      eyebrow: 'Project · 04',
      title: 'Transit-Oriented Mixed-Use Spine',
      type: 'Commercial',
      year: '2023',
      summary:
        'High-density mixed-use development integrating co-working studios, ground-level retail, and sky-gardens to soften the urban heat island effect.',
      deliverables: [
        'FAR Massing & Solar Envelope Modeling',
        'Core & Structural Grid Coordination',
        'Terraced Sky-Garden Landscape',
        'Facade Louver Optimization'
      ],
      tags: ['12,400 sq.m', 'Mixed-Use', 'Revit · AutoCAD · Twinmotion'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET M-101 · MASSING DIAGRAM',
          scale: 'Scale 1:500',
          title: 'Stepped Podium & Shaded Terraces',
          caption:
            'Setback terraces step down toward the neighborhood street, preserving daylight access for adjacent plots.'
        },
        {
          code: 'SHEET M-201 · FACADE SECTION',
          scale: 'Scale 1:25',
          title: 'Terracotta Baguette Sun-Shading Skin',
          caption:
            'Parametrically angled terracotta louvers reduce west-facing cooling loads by over 35%.'
        }
      ]
    },
    {
      num: '05',
      eyebrow: 'Project · 05',
      title: 'Hillside Boutique Eco-Retreat',
      type: 'Hospitality',
      year: '2023',
      summary:
        'Low-impact hillside hospitality cluster built on elevated steel stilts and stone plinths to preserve natural monsoon runoff channels and existing mature trees.',
      deliverables: [
        'Contour Grading & Zero-Cut Foundation',
        'Modular Suite Floor Plans',
        'Rainwater Harvesting Integration',
        'Dusk & Dawn Lighting Visuals'
      ],
      tags: ['1,650 sq.m', 'Eco-Hospitality', 'AutoCAD · SketchUp · Lumion'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET H-101 · CONTOUR CLUSTER',
          scale: 'Scale 1:200',
          title: 'Stilted Timber Cabins Along Natural Ridge',
          caption:
            'Elevated boardwalks connect 10 private suites without disturbing natural hillside drainage.'
        },
        {
          code: 'SHEET H-201 · SUITE MODULE',
          scale: 'Scale 1:50',
          title: 'Frameless Corner Horizon Deck',
          caption:
            'Sliding bamboo screens open the sleeping pavilion to panoramic valley mist.'
        }
      ]
    },
    {
      num: '06',
      eyebrow: 'Project · 06',
      title: 'Incremental Urban Housing Prototype',
      type: 'Housing',
      year: '2022',
      summary:
        'Modular low-rise high-density housing framework enabling families to expand living bays incrementally using precast ferro-cement slabs and shared shaded streets.',
      deliverables: [
        'Cluster Typology & Incremental Matrix',
        'Precast Component Detailing',
        'Shared Courtyard Microclimate Plan',
        'Cost & Material Efficiency Study'
      ],
      tags: ['4,200 sq.m', 'Social Housing', 'AutoCAD · Revit · InDesign'],
      flipbookUrl: '',
      sheets: [
        {
          code: 'SHEET R-101 · INCREMENTAL MATRIX',
          scale: 'Scale 1:100',
          title: 'Phase 1 Core Unit to Phase 3 Multi-Bay Home',
          caption:
            'Wet core and structural frame stay fixed while residents add enclosed rooms or terrace work-nooks over time.'
        },
        {
          code: 'SHEET R-201 · CLUSTER COURTYARD',
          scale: 'Scale 1:200',
          title: 'Car-Free Pedestrian Spine & Play Courts',
          caption:
            'Shaded 4.5m pedestrian lanes foster neighborly interaction and safe outdoor play.'
        }
      ]
    }
  ],

  thesis: {
    eyebrow: 'Thesis Project',
    title: 'Design Thesis',
    descriptionHtml:
      'An architectural investigation into <em>regenerative urban water-edges</em> — reconnecting civic public life, ecological wetlands, and regional craft infrastructure along an evolving riverfront.',
    meta: [
      { label: 'Year', value: '2025 – 2026' },
      { label: 'Institution', value: 'B.Arch Final Year Studio' },
      { label: 'Format', value: 'Monograph · Drawings & Research' }
    ],
    flipbookUrl: '',
    plates: [
      {
        code: 'THESIS PLATE 01 · ABSTRACT & HYPOTHESIS',
        scale: 'Monograph Spread 01 / 04',
        title: 'Reclaiming Forgotten Urban River Edges as Living Civic Infrastructure',
        caption:
          'Mapping seasonal flood plains, heritage ghats, and fragmented pedestrian corridors to establish an ecological and social spine.'
      },
      {
        code: 'THESIS PLATE 02 · SITE STRATEGY & ECOLOGY',
        scale: 'Monograph Spread 02 / 04',
        title: 'Phytoremediation Terraces & Stepped Monsoon Flood Buffers',
        caption:
          'Three-tier terraced embankment slows stormwater runoff, filters greywater through reed beds, and opens dry-season civic plazas.'
      },
      {
        code: 'THESIS PLATE 03 · ARCHITECTURAL INTERVENTION',
        scale: 'Monograph Spread 03 / 04',
        title: 'Water Research Pavilion, Boatyard & Community Archive',
        caption:
          'Cast-in-situ concrete piers elevate timber-louvered exhibition halls above peak flood levels while framing unbroken river vistas.'
      },
      {
        code: 'THESIS PLATE 04 · TECTONICS & DETAILS',
        scale: 'Monograph Spread 04 / 04',
        title: 'Structural Wall Section & Passive Environmental Systems',
        caption:
          'Detailed tectonic assembly demonstrating rainwater harvesting, earth-air cooling ducts, and durable stone-timber joinery.'
      }
    ]
  },

  skills: [
    {
      icon: '◈',
      category: '2D Drafting',
      items: ['AutoCAD', 'Autodesk Revit', 'Working Drawings', 'Municipal Submissions']
    },
    {
      icon: '◉',
      category: '3D Modelling',
      items: ['SketchUp Pro', 'Rhinoceros 3D', 'Revit BIM', 'Physical Models']
    },
    {
      icon: '◎',
      category: 'Rendering',
      items: ['Lumion', 'Enscape', 'V-Ray', 'Twinmotion']
    },
    {
      icon: '✦',
      category: 'Graphics & Sketch',
      items: ['Adobe Photoshop', 'Adobe InDesign', 'Illustrator', 'Hand Sketching']
    },
    {
      icon: '◍',
      category: 'Video & Presentation',
      items: ['Premiere Pro', 'Walkthroughs', 'Client Pitch Decks', 'Site Photography']
    }
  ],

  education: [
    {
      period: '2021 — 2026',
      role: 'Bachelor of Architecture (B.Arch)',
      org: 'School of Architecture (Update Institution)',
      desc:
        'Five-year undergraduate architectural program emphasizing sustainable tropical tectonics, urban design studios, working drawings, and research thesis.'
    },
    {
      period: '2019 — 2021',
      role: 'Higher Secondary Education (Science)',
      org: 'Junior College (Update Institution)',
      desc:
        'Completed higher secondary studies with focus on mathematics, physics, and architectural drawing aptitude.'
    }
  ],

  experience: [
    {
      period: 'Jun 2025 — Dec 2025',
      role: 'Architectural Intern',
      org: 'Design Studio Practice (Update Firm Name)',
      desc:
        'Contributed to residential and hospitality working drawings, municipal sanction sets, 3D interior visualizations, and on-site structural inspections.'
    },
    {
      period: '2024 — Present',
      role: 'Freelance Architectural Designer',
      org: 'Independent Spatial Commissions',
      desc:
        'Delivered concept layouts, bespoke interior elevations, and 3D render packages for residential renovations and boutique commercial spaces.'
    },
    {
      period: '2023 — 2024',
      role: 'NASA Competition Team Lead',
      org: 'College Architecture Guild',
      desc:
        'Led concept ideation, physical model fabrication, and presentation sheet curation for national architectural student trophies.'
    }
  ],

  languages: ['English', 'Marathi', 'Hindi'],
  hobbies: [
    'Architectural Sketching',
    'Scale Model Making',
    'Photography',
    'Traveling',
    'Urban Walking',
    'Cinema & Music'
  ],

  contact: {
    eyebrow: 'Get In Touch',
    heading: "Let's Build Something Together",
    copy:
      'Open to architectural roles, studio collaborations, residential or interior commissions, and design research conversations.',
    email: 'aryan.kale@example.com',
    phone: '+91 98XXX XXXXX',
    location: 'Maharashtra, India',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com/' },
      { label: 'Behance', href: 'https://behance.net/' },
      { label: 'LinkedIn', href: 'https://linkedin.com/' }
    ]
  }
};
