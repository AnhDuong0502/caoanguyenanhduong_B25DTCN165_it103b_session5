let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let n;
do {
    n = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");
} while (!(Number.isInteger(n) && n > 0));

for (let i = 0; i < n; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        if (id && !booksId.includes(id)) {
            break;
        }
    }

    let name;
    while (true) {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
        if (name) {
            break;
        }
    }

    let category;
    while (true) {
        category = prompt(
            `Nhập các thể loại của sách thứ ${i + 1} (các thể loại cách nhau bởi dấu phẩy):`
        );
        if (category) {
            break;
        }
    }

    let quantity;
    while (true) {
        quantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
        if (Number.isInteger(quantity) && quantity >= 0) {
            break;
        }
    }

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(category);
    inventoryQuantity.push(quantity);
}

let totalLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
    let cate = booksCategory[i].toLowerCase();
    if (cate.includes("lập trình")) {
        totalLapTrinh++;
    }
}

console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${totalLapTrinh}`);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < booksCategory.length; i++) {
    let cate = booksCategory[i].toLowerCase();
    if (cate.includes("javascript") && cate.includes("web")) {
        console.log(booksId[i]);
    }
}

let minQuantity = inventoryQuantity[0];
let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < minQuantity) {
        minQuantity = inventoryQuantity[i];
        minIndex = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`
);
