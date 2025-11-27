export const store = {
    flashcards: [
        {
            id: 1,
            question: "What does a red octagonal sign mean?",
            answer: "STOP. You must make a full stop before entering the crosswalk or intersection.",
            category: "Signs"
        },
        {
            id: 2,
            question: "When can you drive in a bike lane?",
            answer: "When you are within 200 feet of a cross street where you plan to turn right.",
            category: "Rules"
        },
        {
            id: 3,
            question: "What is the speed limit in a residential area if not posted?",
            answer: "25 mph.",
            category: "Speed Limits"
        },
        {
            id: 4,
            question: "What does a solid yellow line next to a broken yellow line mean?",
            answer: "Passing is permitted on the side of the broken line, but not on the side of the solid line.",
            category: "Lane Markings"
        },
        {
            id: 5,
            question: "When parking uphill on a street with a curb, which way should you turn your wheels?",
            answer: "Away from the curb.",
            category: "Parking"
        }
    ],
    quizQuestions: [
        {
            id: 1,
            question: "You may drive off of the paved roadway to pass another vehicle:",
            options: [
                "If the shoulder is wide enough to accommodate your vehicle.",
                "If the vehicle ahead of you is turning left.",
                "Under no circumstances."
            ],
            correctIndex: 2
        },
        {
            id: 2,
            question: "You are approaching a railroad crossing with no warning devices and are unable to see 400 feet down the tracks in one direction. The speed limit is:",
            options: [
                "15 mph",
                "20 mph",
                "25 mph"
            ],
            correctIndex: 0
        },
        {
            id: 3,
            question: "When you park on a level road next to a curb:",
            options: [
                "Your wheels must be within 18 inches of the curb.",
                "Your front wheels must be turned towards the side of the road.",
                "You do not need to use your parking brake."
            ],
            correctIndex: 0
        },
        {
            id: 4,
            question: "You are driving on a freeway posted for 65 MPH. The traffic is traveling at 70 MPH. You may legally drive:",
            options: [
                "70 mph or faster to keep up with the speed of traffic.",
                "Between 65 mph and 70 mph.",
                "No faster than 65 mph."
            ],
            correctIndex: 2
        },
        {
            id: 5,
            question: "It is illegal to park your vehicle:",
            options: [
                "In an unmarked crosswalk.",
                "Within three feet of a private driveway.",
                "In a bicycle lane."
            ],
            correctIndex: 0
        }
    ],
    roadSigns: [
        { id: 1, name: "Stop", icon: "🛑", description: "Come to a full stop." },
        { id: 2, name: "Yield", icon: "▽", description: "Slow down and give right of way." },
        { id: 3, name: "No Entry", icon: "⛔", description: "Do not enter this road." },
        { id: 4, name: "Traffic Light", icon: "🚦", description: "Follow signal rules." },
        { id: 5, name: "Construction", icon: "🚧", description: "Road work ahead, slow down." },
        { id: 6, name: "Pedestrian Crossing", icon: "🚶", description: "Watch for people walking." },
        { id: 7, name: "School Zone", icon: "🚸", description: "Slow down, children nearby." },
        { id: 8, name: "No U-Turn", icon: "↪️🚫", description: "U-turns are illegal here." },
        { id: 9, name: "Slippery Road", icon: "🌧️", description: "Road may be slippery when wet." },
        { id: 10, name: "Hospital", icon: "🏥", description: "Hospital nearby." }
    ]
};
