const auditData = [
    {
        criteria: "Arrives within 5 minutes of lesson start",
        levels: {
            1: "Arrives >5 mins late; class disrupted",
            2: "Arrives within 5 mins; slight delay",
            3: "Arrives before start; lesson begins smoothly"
        }
    },
    {
        criteria: "Speaks in a friendly tone",
        levels: {
            1: "Harsh/monotonous tone",
            2: "Sometimes friendly",
            3: "Consistently warm and encouraging"
        }
    },
    {
        criteria: "Listens attentively to children",
        levels: {
            1: "Rarely listens; ignores input",
            2: "Listens sometimes, misses details",
            3: "Actively listens and responds"
        }
    },
    {
        criteria: "Makes eye contact",
        levels: {
            1: "Little/no eye contact",
            2: "Occasional eye contact",
            3: "Regular eye contact across class"
        }
    },
    {
        criteria: "Calls children by name",
        levels: {
            1: "Does not use names",
            2: "Uses names sometimes",
            3: "Uses names regularly for most children"
        }
    },
    {
        criteria: "Praises the children",
        levels: {
            1: "Provides no praise/negative",
            2: "Occasional, generic praise",
            3: "Frequent, specific praise"
        }
    },
    {
        criteria: "Lesson includes small group activities",
        levels: {
            1: "No group work",
            2: "Some group activity, limited",
            3: "Multiple meaningful group activities"
        }
    },
    {
        criteria: "Moves around the class",
        levels: {
            1: "Stays in one spot",
            2: "Moves occasionally, limited area",
            3: "Moves frequently across class"
        }
    },
    {
        criteria: "Asks questions to test understanding",
        levels: {
            1: "Only recall/yes-no",
            2: "Mix of recall and some deeper",
            3: "Regular higher-order questions"
        }
    },
    {
        criteria: "Asks questions to individuals",
        levels: {
            1: "Only whole-class/chorus",
            2: "Some individual questions",
            3: "Regular thoughtful individual questions"
        }
    },
    {
        criteria: "Children can ask questions",
        levels: {
            1: "No opportunities",
            2: "Limited opportunities",
            3: "Encourages and welcomes questions"
        }
    },
    {
        criteria: "Involves boys and girls equally",
        levels: {
            1: "Clear gender bias",
            2: "Some effort, inconsistent",
            3: "Actively ensures equal participation"
        }
    },
    {
        criteria: "Children's work marked",
        levels: {
            1: "No work checked",
            2: "Some work checked, minimal feedback",
            3: "Most/all work checked with feedback"
        }
    },
    {
        criteria: "Does not hit/threaten",
        levels: {
            1: "Uses/threatens punishment",
            2: "No physical harm but harsh threats",
            3: "Never threatens; uses positive discipline"
        }
    },
    {
        criteria: "Does not insult students",
        levels: {
            1: "Insults or sarcasm used",
            2: "Sometimes respectful, occasional negative",
            3: "Always respectful and encouraging"
        }
    },
    {
        criteria: "Leaves at end of lesson",
        levels: {
            1: "Leaves before end",
            2: "Ends early occasionally",
            3: "Stays till end; concludes properly"
        }
    },
    {
        criteria: "Lesson objectives are SMART",
        levels: {
            1: "No/unclear objectives",
            2: "Stated but vague",
            3: "Clear, measurable, specific objectives"
        }
    },
    {
        criteria: "Gives summary at lesson end",
        levels: {
            1: "No summary",
            2: "Brief/incomplete summary",
            3: "Clear structured recap"
        }
    },
    {
        criteria: "Knows subject content",
        levels: {
            1: "Significant gaps",
            2: "Adequate knowledge, minor errors",
            3: "Strong grasp of content"
        }
    },
    {
        criteria: "Delivers subject without mistakes",
        levels: {
            1: "Frequent errors",
            2: "Occasional minor errors",
            3: "Accurate throughout"
        }
    },
    {
        criteria: "Presentable and smart",
        levels: {
            1: "Untidy, distracting",
            2: "Presentable but inconsistent",
            3: "Neat, professional, appropriate"
        }
    },
    {
        criteria: "Uses clear, simple language",
        levels: {
            1: "Confusing/too complex",
            2: "Sometimes clear",
            3: "Always clear and simple"
        }
    },
    {
        criteria: "Uses teaching aids",
        levels: {
            1: "No aids used",
            2: "Some aids, poorly integrated",
            3: "Varied aids effectively used"
        }
    },
    {
        criteria: "Learners touch/feel materials",
        levels: {
            1: "No access",
            2: "Limited access",
            3: "All students engage with materials"
        }
    },
    {
        criteria: "Uses play/activities/role play",
        levels: {
            1: "No interactive methods",
            2: "Occasional, limited",
            3: "Frequent, child-centered methods"
        }
    },
    {
        criteria: "Classroom free of unsafe items",
        levels: {
            1: "Unsafe items present",
            2: "Mostly safe, minor hazards",
            3: "Safe, child-friendly environment"
        }
    },
    {
        criteria: "Classroom arranged suitably",
        levels: {
            1: "Poorly arranged",
            2: "Some organization",
            3: "Well-organized, supports learning"
        }
    },
    {
        criteria: "Materials distributed equally",
        levels: {
            1: "Unevenly shared",
            2: "Partially equal",
            3: "Fairly distributed to all"
        }
    },
    {
        criteria: "Has timetable with varied curriculum",
        levels: {
            1: "No timetable",
            2: "Exists but lacks variety",
            3: "Comprehensive, varied timetable"
        }
    },
    {
        criteria: "Uses varied methodologies",
        levels: {
            1: "Only lecture",
            2: "Some variation",
            3: "Multiple child-centered approaches"
        }
    },
    {
        criteria: "Keeps learning record",
        levels: {
            1: "No records",
            2: "Incomplete/irregular records",
            3: "Complete and updated records"
        }
    },
    {
        criteria: "Majority of children involved",
        levels: {
            1: "<50% engaged",
            2: "50-75% engaged",
            3: ">75% engaged"
        }
    },
    {
        criteria: "Effort to involve passive learners",
        levels: {
            1: "No effort",
            2: "Some effort, inconsistent",
            3: "Consistent, effective effort"
        }
    },
    {
        criteria: "Catering for children with special needs",
        levels: {
            1: "Ignored, no adjustments",
            2: "Some recognition, limited support",
            3: "Actively adapts to needs"
        }
    }
];
