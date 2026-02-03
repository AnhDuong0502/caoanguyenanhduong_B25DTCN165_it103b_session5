let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let n;
do {
    n = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
} while (!(Number.isInteger(n) && n > 0));

for (let i = 0; i < n; i++) {
    let cardId;
    while (true) {
        cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
        if (cardId && !readerCardIds.includes(cardId)) {
            break;
        }
    }

    let name;
    while (true) {
        name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`);
        if (name) {
            break;
        }
    }

    let books;
    while (true) {
        books = prompt(`Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`);
        if (books) {
            break;
        }
    }

    let days;
    while (true) {
        days = +prompt(`Nhập số ngày quá hạn của bạn đọc thứ ${i + 1}:`);
        if (Number.isInteger(days) && days >= 0) {
            break;
        }
    }

    readerCardIds.push(cardId);
    readerNames.push(name);
    borrowedBookCodes.push(books);
    overdueDays.push(days);
}

let countOver10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        countOver10++;
    }
}
console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${countOver10}`);

console.log("Mã thẻ bạn đọc mượn cả sách JS và PYT:");
for (let i = 0; i < borrowedBookCodes.length; i++) {
    let codes = borrowedBookCodes[i].toUpperCase();
    if (codes.includes("JS") && codes.includes("PYT")) {
        console.log(readerCardIds[i]);
    }
}

let maxOverdue = overdueDays[0];
let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > maxOverdue) {
        maxOverdue = overdueDays[i];
        maxIndex = i;
    }
}
console.log(`Bạn đọc quá hạn nhiều nhất: ${readerNames[maxIndex]}`);

let countOver7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        countOver7++;
    }
}

if (countOver7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (countOver7 >= 1 && countOver7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
