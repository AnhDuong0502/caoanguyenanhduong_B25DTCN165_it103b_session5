let booksId = [];
let booksName = [];
let bookStatus = [];

let n;
do {
    n = +prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?");
} while (!(Number.isInteger(n) && n > 0));

for (let i = 0; i < n; i++) {
    let id, name, statusChoice, status;

    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!id);

    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name);

    do {
        statusChoice = +prompt(
            `Nhập tình trạng ban đầu:\n1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp`
        );
    } while (![1, 2, 3].includes(statusChoice));

    if (statusChoice === 1) status = "Hỏng nhẹ";
    if (statusChoice === 2) status = "Hỏng nặng";
    if (statusChoice === 3) status = "Cần sửa gấp";

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(status);
}

console.log("Danh sách ban đầu:");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}

while (true) {
    let choice = +prompt(
        "Chọn thao tác:\n1. Sửa tình trạng sách\n2. Loại bỏ sách\n0. Kết thúc"
    );

    if (choice === 0) break;

    if (choice === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                index = i;
                break;
            }
        }

        if (index === -1) {
            alert("Không tìm thấy sách");
        } else {
            let newStatusChoice;
            do {
                newStatusChoice = +prompt(
                    `Chọn tình trạng mới:\n1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp\n4. Đã sửa xong\n5. Loại bỏ`
                );
            } while (![1, 2, 3, 4, 5].includes(newStatusChoice));

            let newStatus;
            if (newStatusChoice === 1) newStatus = "Hỏng nhẹ";
            if (newStatusChoice === 2) newStatus = "Hỏng nặng";
            if (newStatusChoice === 3) newStatus = "Cần sửa gấp";
            if (newStatusChoice === 4) newStatus = "Đã sửa xong";
            if (newStatusChoice === 5) newStatus = "Loại bỏ";

            bookStatus[index] = newStatus;
        }
    }

    if (choice === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                index = i;
                break;
            }
        }

        if (index === -1) {
            alert("Không tìm thấy sách");
        } else {
            booksId.splice(index, 1);
            booksName.splice(index, 1);
            bookStatus.splice(index, 1);
        }
    }

    console.log("Danh sách hiện tại:");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
    }
}

let fixedCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") fixedCount++;
    if (bookStatus[i] === "Loại bỏ") removedCount++;
}

console.log("BÁO CÁO CUỐI");
console.log(`Tổng số sách còn lại: ${booksId.length}`);
console.log(`Số sách đã sửa xong: ${fixedCount}`);
console.log(`Số sách loại bỏ: ${removedCount}`);

if (booksId.length > 0) {
    console.log("Danh sách sách còn lại:");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
    }
} else {
    console.log("Không còn sách nào trong danh sách");
}
