let books=[`Nha Gia kim`,`Dac Nhan Tam`,`Tuan Lam Viec 4 Gio`];
let choice;
let newbook,Lendbook,editbook;
let index;
do{
    choice=+prompt(
        `--- THƯ VIỆN KHOA HỌC ---
        1. Xem danh sách
        2. Nhập sách mới
        3. Mượn sách (Xóa)
        4. Sửa tên sách
        5. Sắp xếp kệ
        0. Thoát`
    );
    switch(choice){
        case 1:
            console.log(`=> Danh sách hiện tại (${books.length} cuốn):`)
            if (books.length === 0) {
         console.log(" Danh sách sách đang trống");
            } else {
              for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
              }
            }
        break;
        case 2:
          let newbook;
     do {
          newbook = prompt("Mời bạn nhập tên sách mới");
           if (newbook === null) {
        alert("Bạn đã hủy thao tác");
        break;
    }
       newbook = newbook.trim();
        if (newbook === "") {
        alert(" Tên sách không được để trống, vui lòng nhập lại!");
    }
    } while (newbook === "");

if (newbook !== null && newbook !== "") {
    books.push(newbook);
    alert(" Đã thêm sách thành công!");
}

        break;
        case 3:
 

    do {
         lendbook = prompt("Mời bạn nhập tên sách muốn mượn").trim();

         if (lendbook === "") {
        alert(" Tên sách không được để trống!");
            }
    } while (lendbook === "");

        index = books.indexOf(lendbook);

        if (index === -1) {
    alert(` Không tìm thấy sách '${lendbook}' trong kho`);
        } else {
    let removedBook = books.splice(index, 1);
    alert(` Đã cho mượn cuốn '${removedBook[0]}'`);
        }

        break;
        case 4:
       do {
    editbook = prompt("Nhập tên sách cần sửa").trim();

    if (editbook === "") {
        alert("Tên sách không được để trống!");
    }
    } while (editbook === "");

    index = books.indexOf(editbook);

    if (index === -1) {
    alert("Không tìm thấy sách trong kho");
    } else {

    do {
        newName = prompt("Nhập tên sách mới").trim();

        if (newName === "") {
            alert("Tên sách mới không được để trống!");
        }
    } while (newName === "");

    books[index] = newName;
    alert(`Đã sửa sách '${editbook}' thành '${newName}'`);
}   
        break;
        case 5:
        books.sort();
        console.log(`Mảng đã được sắp xếp`);
       for(let i=0;i<books.length;i++){
        console.log(`${i+1}.${books[i]}`);
       }
        break;
    }
}while(choice!==0)
