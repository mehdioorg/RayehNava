const db = require("./db");


const book = {

    book_id: "midnight-library",

    title: "کتابخانه نیمه شب",

    original_title: "The Midnight Library",

    author: "مت هیگ",

    narrator: "فاطمه رجبی",

    category: "رمان",

    publisher: "رایحه نوا",

    description:
    "داستان نورا سید است که بین زندگی‌های مختلف و انتخاب‌های گذشته خود فرصتی دوباره برای تجربه مسیرهای متفاوت زندگی پیدا می‌کند.",

    cover_file_id:
    "AgACAgQAAxkBAAObalgNULQpiNM-Gmt7QO4OxTZKsX0AAmgMaxs5hshSkUSJbd1QRIYBAAMCAAN5AAM9BA",

    status: "available"

};


const insert = db.prepare(`

INSERT OR IGNORE INTO books

(
book_id,
title,
original_title,
author,
narrator,
category,
publisher,
description,
cover_file_id,
status
)

VALUES

(
@book_id,
@title,
@original_title,
@author,
@narrator,
@category,
@publisher,
@description,
@cover_file_id,
@status
)

`);


insert.run(book);


console.log("✅ Book Imported");