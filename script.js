var hoaqua=prompt("Nhập tên loại hoa quả:").toLowerCase();
    switch(hoaqua){
        case "cam":
        document.getElementById("result").innerHTML = "Giá cam là 20.000 đồng/kg";
        break;
        case "bưởi":
        document.getElementById("result").innerHTML = "Giá bưởi là 30.000 đồng/kg";
        break;
        case "xoài":
        document.getElementById("result").innerHTML = "Giá xoài là 25.000 đồng/kg";
        break;
        case "dưa hấu":
        document.getElementById("result").innerHTML = "Giá dưa hấu là 15.000 đồng/kg";
        break;
        default:
        document.getElementById("result").innerHTML = "Tìm không thấy";
    }