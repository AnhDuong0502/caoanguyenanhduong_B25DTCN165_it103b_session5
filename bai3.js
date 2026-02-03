let booksid = [];
let booksname = [];
let inventoryquantity = [];
let n;
let count = 0;
let out = "";

do {
    n = +prompt(`Số loại sách cần kiểm tra bổ sung là`);
} while (!(Number.isInteger(n) && n > 0));

for (let i = 0; i < n; i++) {
    let id, name, quantity;

    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!id);

    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name);

    do {
        quantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
    } while (!(Number.isInteger(quantity) && quantity >= 0));

    booksid.push(id);
    booksname.push(name);
    inventoryquantity.push(quantity);
}

console.log(`Danh sách sách cần xem xét bổ sung (${booksid.length} loại):`);

for (let i = 0; i < booksid.length; i++) {
    console.log(
        `${i + 1}. Mã: ${booksid[i]} - Tên: ${booksname[i]} - Còn: ${inventoryquantity[i]} bản`
    );

    if (inventoryquantity[i] <= 5) {
        count++;
    }

    if (inventoryquantity[i] === 0) {
        out += booksid[i] + " ";
    }
}

console.log(`Số sách cần ưu tiên bổ sung (≤5 bản): ${count}`);

if (out) {
    console.log(`Các mã sách đã hết hàng (0 bản): ${out.trim()}`);
} else {
    console.log(`Không có sách nào hết hàng`);
}
