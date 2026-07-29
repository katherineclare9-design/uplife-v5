// =====================
// UpLift Badge System
// =====================


const badges = {


    firstStep: {

        name: "First Step",

        icon: "🌱",

        description: "Complete your first workout",

        requirement: () => userData.workoutsCompleted >= 1

    },


    coreStarter: {

        name: "Core Starter",

        icon: "🔥",

        description: "Complete 5 core workouts",

        requirement: () => userData.coreWorkouts >= 5

    },


    strengthStarter: {

        name: "Strength Starter",

        icon: "💪",

        description: "Complete 5 strength workouts",

        requirement: () => userData.strengthWorkouts >= 5

    },


    flexibilityFlow: {

        name: "Flexibility Flow",

        icon: "🩰",

        description: "Complete 10 flexibility sessions",

        requirement: () => userData.flexibilitySessions >= 10

    },


    backspotPower: {

        name: "Backspot Power",

        icon: "🤸",

        description: "Complete 10 backspot workouts",

        requirement: () => userData.backspotWorkouts >= 10

    },


    dedicatedAthlete: {

        name: "Dedicated Athlete",

        icon: "🏆",

        description: "Complete 50 workouts",

        requirement: () => userData.workoutsCompleted >= 50

    }


};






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
