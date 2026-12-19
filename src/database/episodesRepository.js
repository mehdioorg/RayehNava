const db = require("./db");

function getEpisodes(bookId) {

    return db.prepare(`
        SELECT *
        FROM episodes
        WHERE book_id=?
        ORDER BY episode_number
    `).all(bookId);

}

function updateEpisodeTitle(id, title) {

    return db.prepare(`
        UPDATE episodes
        SET
            title=?
        WHERE id=?
    `).run(

        title,
        id

    );

}

function deleteEpisode(id) {

    return db.prepare(`
        DELETE FROM episodes
        WHERE id=?
    `).run(id);

}



module.exports = {
    deleteEpisode,
    updateEpisodeTitle,
    getEpisodes
};