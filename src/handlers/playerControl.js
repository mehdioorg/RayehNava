const db = require("../database/db");
const playerMenu = require("../keyboards/playerMenu");


module.exports = (bot) => {


    bot.action(/^next_ep_(\d+)$/, async (ctx)=>{

        await ctx.answerCbQuery();


        const currentId = Number(ctx.match[1]);


        const current = db.prepare(`
            SELECT *
            FROM episodes
            WHERE id=?
        `).get(currentId);


        const next = db.prepare(`
            SELECT *
            FROM episodes
            WHERE book_id=?
            AND episode_number > ?
            ORDER BY episode_number ASC
            LIMIT 1
        `).get(
            current.book_id,
            current.episode_number
        );


        if(!next){
            return ctx.reply("این آخرین قسمت است.");
        }


        const total = db.prepare(`
            SELECT COUNT(*) as c
            FROM episodes
            WHERE book_id=?
        `).get(current.book_id).c;



        await ctx.replyWithAudio(
            next.audio_file_id,
            {
                caption:
`🎧 قسمت ${next.episode_number}

${next.title}`,

                ...playerMenu(next,total)
            }
        );

    });



    bot.action(/^prev_ep_(\d+)$/, async(ctx)=>{

        await ctx.answerCbQuery();


        const currentId = Number(ctx.match[1]);


        const current = db.prepare(`
            SELECT *
            FROM episodes
            WHERE id=?
        `).get(currentId);



        const prev = db.prepare(`
            SELECT *
            FROM episodes
            WHERE book_id=?
            AND episode_number < ?
            ORDER BY episode_number DESC
            LIMIT 1
        `).get(
            current.book_id,
            current.episode_number
        );


        if(!prev){
            return ctx.reply("این اولین قسمت است.");
        }


        const total = db.prepare(`
            SELECT COUNT(*) as c
            FROM episodes
            WHERE book_id=?
        `).get(current.book_id).c;



        await ctx.replyWithAudio(
            prev.audio_file_id,
            {
                caption:
`🎧 قسمت ${prev.episode_number}

${prev.title}`,

                ...playerMenu(prev,total)
            }
        );


    });


};
