let listbook=[];
let latebook;
let n;
let count=0;
do{
    n=+prompt(`Số sách trả muộn hôm nay là`);
}while(!(Number.isInteger(n)&&n>0))
    for(let i=1;i<=n;i++){
        latebook=prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i} :`);
        listbook.push(latebook);
        if(latebook.length>20){
            count++;
        }
    }
    console.log(`Tổng số sach đã được trả muộn:${n}`);
    console.log(`Danh sách đã trả bị muộn:`)
    for(let i=0;i<n;i++){
        console.log(`${i+1}:${listbook[i]}`)
    }
    console.log(`Số lượng sách có tên dài hơn 20 ký tự:${count}`)