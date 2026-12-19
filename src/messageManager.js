async function deleteLastBotMessage(ctx) {

    const messageId = ctx.session?.lastBotMessageId;

    if (!messageId) {
        return;
    }

    try {

        await ctx.telegram.deleteMessage(
            ctx.chat.id,
            messageId
        );

    } catch (err) {

        // اگر پیام قبلاً حذف شده باشد،
        // نباید ربات متوقف شود.
        console.log(
            "DELETE LAST BOT MESSAGE:",
            err.description || err.message
        );

    }

    delete ctx.session.lastBotMessageId;
}


async function sendPage(ctx, method, ...args) {

    await deleteLastBotMessage(ctx);

    const message = await ctx[method](...args);

    if (message?.message_id) {

        ctx.session.lastBotMessageId =
            message.message_id;

    }

    return message;
}


module.exports = {
    deleteLastBotMessage,
    sendPage
};