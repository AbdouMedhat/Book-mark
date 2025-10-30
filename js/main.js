var bookMarkName = document.getElementById("bookMarkNameInput");
var websiteInput = document.getElementById("websiteInput");
var containerElement=document.getElementById("containerStr");


var productList =[]

if(localStorage.getItem("bookmark"))
{
    productList = JSON.parse(localStorage.getItem("bookmark"))
    display(productList)

}


function addProduct()
{
   if(isValidProductRegex(ValidRegex.bookNameRegex , bookMarkName) &&
       isValidProductRegex(ValidRegex.websiteProductRegex , websiteInput))
   {
     var product = 
    {
        productName : bookMarkName.value,
        productWebsite : websiteInput.value,
    }
    productList.push(product)

    localStorage.setItem("bookmark" , JSON.stringify(productList))
    
    
    display(productList)
    resetAllInput()
   }
  
}



function display(targetList)
{
    var productStr=``
    for(var i=1; i<targetList.length ; i++)
    {
        productStr+=`<div class="elements container bg-light">
        <ul class="d-flex list-unstyled text-center fs-6">
            <li class="w-25" >${i}</li>
            <li class="w-25">${targetList[i].productName}</li>
            <li class="w-25"><button class="btn btn-success"> <a class="text-decoration-none text-white" href="${targetList[i].productWebsite}" target="_blank">Visit</a></button></li>
            <li class="w-25"><button onclick="DeleteProduct(${i})" class="btn btn-danger">Delete</button></li>
        </ul>
    </div>
`
    }
    containerElement.innerHTML = productStr
    
}


function resetAllInput()
{
    bookMarkName.value=null;
    websiteInput.value=null;
}



function DeleteProduct (DeleteIndex)
{
    productList.splice(DeleteIndex , 1);
    localStorage.setItem("bookMark", JSON.stringify(productList))
    display(productList)
}



var ValidRegex =
{
    bookNameRegex :/^[a-zA-Z\s]{4,12}/,
    websiteProductRegex :/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-z]{2,}([\/\w.-]*)*\/?$/
}

function isValidProductRegex(regex , productInput)
{
    if(regex.test(productInput.value))
    {
        productInput.classList.add("is-valid");
        productInput.classList.remove("is-invalid");
        productInput.nextElementSibling.classList.replace("d-block","d-none");

        return true
    }
    else
    {
        productInput.classList.add("is-invalid");
        productInput.classList.remove("is-valid");
        productInput.nextElementSibling.classList.replace("d-none","d-block");
        return false
    }
    }
