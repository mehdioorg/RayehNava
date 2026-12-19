require('dotenv').config();

require("./database/db");
require("./database/init");
require("./database/migrate");
require("./database/migrations/addUserBan");

const { Telegraf, session } = require("telegraf");

const stage = require("./scenes");

const checkBan = require("./middlewares/checkBan");

const checkBannedUser = require("./middlewares/checkBannedUser");

const maintenanceMode = require("./middlewares/maintenanceMode");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.use(session());

bot.use(checkBan);

bot.use(stage.middleware());

bot.use(maintenanceMode);

// بررسی مسدود بودن کاربر
bot.use(checkBannedUser);


require("./handlers/registerUser")(bot);
// اتصال فرمان‌ها
require('./handlers/start')(bot);
require('./handlers/buttons')(bot);
require('./handlers/books')(bot);
require("./handlers/userPodcasts")(bot);
require('./handlers/bookActions')(bot);
require('./handlers/bookDetails')(bot);
require("./handlers/backToBooks")(bot);
//require('./handlers/getFileId')(bot);
require("./handlers/listen")(bot);
require("./handlers/favorites")(bot);
require("./handlers/episodesList")(bot);
require("./handlers/episodes")(bot);
require("./handlers/pages")(bot);
require("./handlers/playEpisode")(bot);
require("./handlers/playerControl")(bot);
require("./handlers/profile")(bot);
require("./handlers/ownerPanel")(bot);
//require("./handlers/ownerLogs")(bot);
require("./handlers/adminBooks")(bot);
require("./handlers/adminPodcasts")(bot);
require("./handlers/addPodcast")(bot);
require("./handlers/listPodcasts")(bot);
require("./handlers/viewPodcast")(bot);
require("./handlers/sendPodcastAudio")(bot);
require("./handlers/deletePodcast")(bot);
require("./handlers/manageEpisodes")(bot);
require("./handlers/manageBookEpisodes")(bot);
require("./handlers/uploadEpisode")(bot);
require("./handlers/addEpisode")(bot);
require("./handlers/ownerUsers")(bot);
require("./handlers/ownerBackup")(bot);
require("./handlers/ownerAdmins")(bot);
require("./handlers/ownerBanUser")(bot);
require("./handlers/ownerStatistics")(bot);
require("./handlers/ownerSettings")(bot);
require("./handlers/addAdmin")(bot);
require("./handlers/confirmAdmin")(bot);
require("./handlers/contentAdminPanel")(bot);
require("./handlers/contentStatistics")(bot);
require("./handlers/adminList")(bot);
require("./handlers/adminInfo")(bot);
require("./handlers/removeAdmin")(bot);
require("./handlers/confirmRemoveAdmin")(bot);
require("./handlers/adminLogs")(bot);
require("./handlers/playerControls")(bot);
require("./handlers/listBooks")(bot);
require("./handlers/adminBook")(bot);
require("./handlers/deleteBook")(bot);
require("./handlers/editBook")(bot);
require("./handlers/publishNotification")(bot);

//require("./handlers/notifyPodcasts")(bot);


require("./handlers/editTitle")(bot);
require("./handlers/editAuthor")(bot);
require("./handlers/editNarrator")(bot);
require("./handlers/editTranslator")(bot);
require("./handlers/editPublisher")(bot);
require("./handlers/editCategory")(bot);
require("./handlers/editDescription")(bot);
require("./handlers/editCover")(bot);
require("./handlers/editTotalEpisodes")(bot);
require("./handlers/toggleFeatured")(bot);
require("./handlers/toggleLatest")(bot);

require("./handlers/episodeManager")(bot);
require("./handlers/previewEpisode")(bot);
require("./handlers/editEpisodeTitle")(bot);
require("./handlers/deleteEpisode")(bot);

    
require("./handlers/addBook")(bot);
//require("./handlers/saveBook")(bot);




bot.catch((err, ctx) => {
    console.error('❌ Bot Error:', err);
});


bot.on("callback_query", async (ctx, next) => {

    console.log("CALLBACK:", ctx.callbackQuery.data);

    return next();

});

//ایدی عکس بهت میده
bot.on("photo", async (ctx, next) => {

    const photos = ctx.message.photo;

   if (!photos || !photos.length) {
       return next();
   }

    const largestPhoto = photos[photos.length - 1];

    console.log(
       "📸 PHOTO FILE ID:",
        largestPhoto.file_id
   );

  return ctx.reply(
      `📸 Photo File ID:\n\n${largestPhoto.file_id}`
    );
});

// اجرای ربات
bot.launch();

console.log('✅ RayehNava Bot Started');