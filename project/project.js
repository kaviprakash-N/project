let product=[
    {
        id:1,
        productname:"bike",
        image:"https://www.bmwmotorcycles.com/content/dam/bmwmotorradnsc/common/multiimages/images/home/stage/2027/no-logo/nsc-f450rr-P0N5A-no-logo-multiimage-homestage-2560x1440.jpg.asset.1790753525391.jpg.14_16_640.jpg",
        price:3000000,
        rating:5,
        stock:50,
    },
    {
        id:2,
        productname:"car",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPoHNFu4nRpuNRfMQUaE2gKEhE3PMOTbYbEk-oaGbiNg&s=10",
        price:15000000,
        rating:4.5,
        stock:20,
    },
     {
        id:3,
        productname:"truck",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStaeNTbolRAOy2CU5_CVf29mPq3gE5m152N_yCRUdYibBl5qWJ7sc1UHzl&s=10",
        price:20000000,
        rating:5,
        stock:10,
    },
    {
        id:4,
        productname:"bus",
        image:"https://assets.volvo.com/is/image/VolvoInformationTechnologyAB/BS%20VI%20Bus%20Single%20Axcel_Single%20Bus?wid=1024",
        price:25000000,
        rating:3,
        stock:30,
    },
    {
        id:5,
        productname:"excavator",
        image:"https://images.tractorjunction.com/Infrajunction-prod/Volvo_EC_1500_Electric_12083d69e6.webp?format=webp&quality=40&width=750",
        price:8000000,
        rating:2,
        stock:50,
    },
    {
        id:6,
        productname:"tractor",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1hIOWsD7Rpm1qDwkuPnF5KDhj8rkcTnb68uVGWj6XGQ&s=10",
        price:12000000,
        rating:4.5,
        stock:20,
    },
    {
        id:7,
        productname:"blackho_loader",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJLURwpfUypElhjOGbqtogt0olkaV12SAkaI_QoT7cebllT0Zu4ugvz9c&s=10",
        price:12000000,
        rating:2,
        stock:40,
    },
    {
        id:8,
        productname:"crain",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtHxqKc4S3o3eF_RRhftjBFOcdSrHkhQkwWPpMy2ezNg&s",
        price:12000000,
        rating:4,
        stock:40,
        
    },

]

let root=document.getElementById("root");

let result=product.map((ele)=>{
    return`
    <section>
    <h1>${ele.productname}</h1>

    <br>
    <img src="${ele.image}"/>
    <h3>price:${ele.price}Rs</h3>
    <h4>rating:${"⭐".repeat(ele.rating)}</h4>
    <h5>stock:${ele.stock}</h5>

    <a href="" onclick="getId(${ele.id})">View more</a>

    </section>
    `;
});
root.innerHTML=result;

function getId(id){
    localStorage.setItem("id",id);

}