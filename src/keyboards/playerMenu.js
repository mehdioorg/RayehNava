const { Markup } = require("telegraf");

function playerMenu(episode, maxEpisode) {

    const keyboard = [];

    const navigation = [];

    const bookId = episode.book_id;
    const episodeNumber = episode.episode_number;

    console.log("PLAYER MENU DEBUG:");
    console.log("Episode ID:", episode.id);
    console.log("Episode Number:", episodeNumber);
    console.log("Book ID:", bookId);
    console.log("Max Episode:", maxEpisode);

    

    // قسمت قبلی
    if (episodeNumber > 1) {

        navigation.push(
            Markup.button.callback(
                "⬅️ قسمت قبلی",
                `prev_ep_${episode.id}`
            )
        );

    }

    // قسمت بعدی
    if (episodeNumber < maxEpisode) {

        navigation.push(
            Markup.button.callback(
                "قسمت بعدی ➡️",
                `next_ep_${episode.id}`
            )
        );

    }

    if (navigation.length) {
        keyboard.push(navigation);
    }

    // خروج
    keyboard.push([
        Markup.button.callback(
            "❌ خروج از پخش",
            "exit_player"
        )
    ]);

    return Markup.inlineKeyboard(keyboard);
}

module.exports = playerMenu;