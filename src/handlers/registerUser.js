const {
    getUser,
    createUser
} = require("../database/userRepository");


module.exports = (bot) => {


    bot.use(async (ctx, next) => {


        if (!ctx.from) {

            return next();

        }


        try {


            const user = getUser(ctx.from.id);


            if (!user) {


                createUser({

                    telegram_id: ctx.from.id,

                    first_name: ctx.from.first_name || "",

                    last_name: ctx.from.last_name || "",

                    username: ctx.from.username || "",

                    joined_at: new Date().toISOString()

                });


                console.log(
                    "✅ New User:",
                    ctx.from.id
                );


            }


        } catch(err) {


            console.error(
                "Register User Error:",
                err
            );


        }


        return next();


    });


};