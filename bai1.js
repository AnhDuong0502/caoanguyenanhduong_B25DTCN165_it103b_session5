let listbook=[];
let n;
let bookname;
do{
    n=+prompt(`Bạn muốn trả bao nhiêu cuốn sách?`);
}while(!(Number.isInteger(n)&&n>0))
    for(let i=1;i<=n;i++){
        booknamea=prompt(`Nhập tên cuốn sách thứ ${i} :`);
        listbook.push(bookname);
    }
    
    console.log(`Tổng số sach đã được trả:${n}`);
    console.log(`Danh sách đã trả:`)
    for(let i=1;i<=n;i++){
        console.log(`${i}:${listbook[i-1]}`)
    }