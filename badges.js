// =====================
// UpLift Badge System
// =====================


const badges = {


    // =====================
    // GETTING STARTED
    // =====================


    firstStep: {

        name: "First Step",

        icon: "🌱",

        description: "Complete your first workout",

        requirement: () => userData.workoutsCompleted >= 1

    },


    buildingMomentum: {

        name: "Building Momentum",

        icon: "🌿",

        description: "Complete 10 workouts",

        requirement: () => userData.workoutsCompleted >= 10

    },


    dedicatedAthlete: {

        name: "Dedicated Athlete",

        icon: "🏆",

        description: "Complete 50 workouts",

        requirement: () => userData.workoutsCompleted >= 50

    },


    centuryAthlete: {

        name: "Century Athlete",

        icon: "💯",

        description: "Complete 100 workouts",

        requirement: () => userData.workoutsCompleted >= 100

    },





    // =====================
    // CORE
    // =====================


    coreStarter: {

        name: "Core Starter",

        icon: "🔥",

        description: "Complete 5 core workouts",

        requirement: () => userData.coreWorkouts >= 5

    },


    coreCrusher: {

        name: "Core Crusher",

        icon: "💥",

        description: "Complete 25 core workouts",

        requirement: () => userData.coreWorkouts >= 25

    },


    coreMaster: {

        name: "Core Master",

        icon: "👑",

        description: "Complete 100 core workouts",

        requirement: () => userData.coreWorkouts >= 100

    },





    // =====================
    // STRENGTH
    // =====================


    strengthStarter: {

        name: "Strength Starter",

        icon: "💪",

        description: "Complete 5 strength workouts",

        requirement: () => userData.strengthWorkouts >= 5

    },


    strengthBuilder: {

        name: "Strength Builder",

        icon: "⚡",

        description: "Complete 25 strength workouts",

        requirement: () => userData.strengthWorkouts >= 25

    },


    strengthLegend: {

        name: "Strength Legend",

        icon: "🏋️",

        description: "Complete 100 strength workouts",

        requirement: () => userData.strengthWorkouts >= 100

    },





    // =====================
    // FLEXIBILITY
    // =====================


    flexibilityFlow: {

        name: "Flexibility Flow",

        icon: "🩰",

        description: "Complete 10 flexibility sessions",

        requirement: () => userData.flexibilitySessions >= 10

    },


    flexibilityMaster: {

        name: "Flexibility Master",

        icon: "🌈",

        description: "Complete 50 flexibility sessions",

        requirement: () => userData.flexibilitySessions >= 50

    },





    // =====================
    // BACKSPOT
    // =====================


    backspotPower: {

        name: "Backspot Power",

        icon: "🤸",

        description: "Complete 10 backspot workouts",

        requirement: () => userData.backspotWorkouts >= 10

    },


    backspotMaster: {

        name: "Backspot Master",

        icon: "👑",

        description: "Complete 50 backspot workouts",

        requirement: () => userData.backspotWorkouts >= 50

    },





    // =====================
    // LEVELS
    // =====================


    levelFive: {

        name: "Level 5",

        icon: "⭐",

        description: "Reach Level 5",

        requirement: () => userData.level >= 5

    },


    levelTen: {

        name: "Level 10",

        icon: "🌟",

        description: "Reach Level 10",

        requirement: () => userData.level >= 10

    },


    levelTwentyFive: {

        name: "Level 25",

        icon: "👑",

        description: "Reach Level 25",

        requirement: () => userData.level >= 25

    }





};







// =====================
// BADGE CHECKING
// =====================


function checkBadges(){


    Object.keys(badges).forEach(badgeID => {


        const badge = badges[badgeID];



        if(

            badge.requirement()

            &&

            !userData.unlockedBadges.includes(badgeID)

        ){


            userData.unlockedBadges.push(badgeID);



            alert(

                "🎉 Badge Unlocked!\n\n"

                +

                badge.icon

                +

                " "

                +

                badge.name

            );


        }



    });



    saveUserData();


}
