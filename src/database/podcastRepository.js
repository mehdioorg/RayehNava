const db = require("./db");


// ➕ افزودن پادکست
function addPodcast({
    title,
    description,
    coverFileId,
    audioFileId,
    duration,
    fileSize,
    createdBy
}) {

    return db.prepare(`
        INSERT INTO podcasts (

            title,
            description,
            cover_file_id,
            audio_file_id,
            duration,
            file_size,
            status,
            created_by,
            created_at

        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(

        title,
        description,
        coverFileId,
        audioFileId,
        String(duration || ""),
        String(fileSize || ""),
        "published",
        createdBy,
        new Date().toISOString()

    );

}


// 📋 دریافت همه پادکست‌ها
function getAllPodcasts() {

    return db.prepare(`
        SELECT *
        FROM podcasts
        ORDER BY id DESC
    `).all();

}


// 🔍 دریافت یک پادکست
function getPodcastById(id) {

    return db.prepare(`
        SELECT *
        FROM podcasts
        WHERE id = ?
    `).get(id);

}


// 🗑 حذف پادکست
function deletePodcast(id) {

    return db.prepare(`
        DELETE FROM podcasts
        WHERE id = ?
    `).run(id);

}


module.exports = {

    addPodcast,
    getAllPodcasts,
    getPodcastById,
    deletePodcast

};