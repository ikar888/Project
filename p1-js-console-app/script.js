let dataPhoneBook = {
    // contactName: [],
    // contactPhoneNumber: [],
};

const dataManager = {
    idNumber : 1,
    addData(name, phone) {
        dataPhoneBook[dataManager.idNumber++] = {name, phone};
        alert(`Name: ${name} Phone Number: ${phone} added successfully!`);
        // refactored to checkDuplicate func
        // for (let i = 0 ; i < dataPhoneBook.contactName.length; i++) {
        //     if (dataPhoneBook.contactName[i] === name || dataPhoneBook.contactPhoneNumber[i] === phone) {
        //         if (dataPhoneBook.contactName[i] === name && dataPhoneBook.contactPhoneNumber[i] === phone) {
        //             console.log(`Contact Name: ${name} and Phone Number: ${phone} already exists.`);
        //         }else if (dataPhoneBook.contactPhoneNumber[i] === phone) {
        //             console.log(`Contact Phone Number: ${phone} already exists.`);
        //         }else {
        //             console.log(`Contact Name: ${name} already exists.`);
        //         }
        //         return;
        //     }
        // }
        // old code for arrays
        // dataPhoneBook.contactName.push(name);
        // dataPhoneBook.contactPhoneNumber.push(phone);
        },

    editData(nameOrPhone) {
        let contactFound = false;
        let userInput = "";
        let dataDuplicate = "";
        let dataEmpty = "";
        for(let i = 1; i < dataManager.idNumber ; i++) {
            // if(!Object.entries(dataPhoneBook).length) {
            //     break;
            // }
            if(dataPhoneBook[i] === undefined) {
                ++i;
            }
            try {
            if(dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase() || dataPhoneBook[i].phone === nameOrPhone) {
                if(dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase()){
                    do {
                        userInput = prompt("Enter the new Name: ");
                        dataEmpty = dataManager.checkEmpty(userInput);
                        dataDuplicate = dataManager.checkDuplicate(userInput, "name");
                    } while(dataDuplicate || dataEmpty); 
                    dataPhoneBook[i].name = userInput;
                    alert(`Name: ${nameOrPhone} updated to ${dataPhoneBook[i].name} successfully!
Name: ${dataPhoneBook[i].name} Phone Number: ${dataPhoneBook[i].phone}`);
                    //i = idNumber;
                    //contactFound = true;
                    return;
                } else {
                    do {
                        userInput = prompt("Enter the new Phone Number: ");
                        dataEmpty = dataManager.checkEmpty(userInput);
                        dataDuplicate = dataManager.checkDuplicate(userInput, "number");
                    } while(dataDuplicate || dataEmpty);
                    dataPhoneBook[i].phone = userInput;
                    alert(`Phone Number: ${nameOrPhone} updated to ${dataPhoneBook[i].phone} successfully!
Name: ${dataPhoneBook[i].name} Phone Number: ${dataPhoneBook[i].phone}`);
                    //i = idNumber;
                    //contactFound = true;
                    return;
                }
            }
        } catch {
            alert("Contact not Found!");
            return;
        }  
        }
        if(!contactFound) {
            alert("Contact not Found!");
        }
        // old code for arrays
        // for (let i = 0; i < dataPhoneBook.contactName.length; i++) {
        //     if (dataPhoneBook.contactName[i] == userInput || dataPhoneBook.contactPhoneNumber[i] == userInput) {
        //         if (dataPhoneBook.contactName[i] == userInput) {
        //             dataPhoneBook.contactName[i] = prompt("Enter the new Name:");
        //         }else {
        //             dataPhoneBook.contactNumber[i] = prompt("Enter the new Phone Number:");
        //         }
        //         return;
        //     }else {
        //         console.log(`Contact not found!`);
        //     }
        // }
    },

    viewAllData() {
        if(!Object.entries(dataPhoneBook).length) {
            alert("Empty Contacts!")
                return;
            }
        console.table(dataPhoneBook);
    },

    deleteData(index) {
            if(dataPhoneBook[index] !== undefined) {
                alert(`Name: ${dataPhoneBook[index].name} Phone Number: ${dataPhoneBook[index].phone} successfully deleted!`);
                delete dataPhoneBook[index];            
            } else {
                alert("Contact not Found!");
            }
    },

    searchData(nameOrPhone) {
        let contactFound = false;
        if(!Object.entries(dataPhoneBook).length) {
            alert("Empty Contacts!")
                return;
            }
        for(let i = 1; i < dataManager.idNumber ; i++) {
            // if(!Object.entries(dataPhoneBook).length) {
            //     break;
            // }
            if(dataPhoneBook[i] === undefined) {
                ++i;
            }
            try {
            if(dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase() || dataPhoneBook[i].phone === nameOrPhone) {
                console.table(dataPhoneBook[i]);
                //i = idNumber;
                //contactFound = true;
                return;
            }
        } catch {
            alert("Contact not Found!");
            return;
        }
        }   
        if(!contactFound) {
            alert("Contact not Found!");
        }
    },

    checkDuplicate(nameOrPhone, keyword) {
        for(let i = 1; i < dataManager.idNumber; i++) {
            // if(!Object.entries(dataPhoneBook).length) {
            //     break;
            // }
            try {
            if(dataPhoneBook[i] === undefined) {
                ++i;
            }
            if(dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase() && keyword === "name"){
                alert("Duplicate Name");
                return true;
            } else if(dataPhoneBook[i].phone === nameOrPhone && keyword === "number")  {
                alert("Duplicate Phone Number");
                return true;
            }
            } catch {
                return false;
            }

        }
    },

    checkEmpty(nameOrPhone) {
        if (nameOrPhone === null || nameOrPhone === null || nameOrPhone === "" || nameOrPhone === "") {
            alert("Invalid Input!");
            return true;
        }
        else
            return false;
    },

    userInput(promptSelection) {
        let nameOrPhoneNumber = "";
        let dataEmpty = "";
        let dataDuplicate = "";
        switch (promptSelection) {
            case "name":
                do {
                    nameOrPhoneNumber = prompt("Enter Name: ");
                    dataEmpty = dataManager.checkEmpty(nameOrPhoneNumber);
                    dataDuplicate = dataManager.checkDuplicate(nameOrPhoneNumber, "name");
                } while(dataEmpty || dataDuplicate);
                return nameOrPhoneNumber;
            case "number":
                do {
                nameOrPhoneNumber = prompt("Enter number: ");
                dataEmpty = dataManager.checkEmpty(nameOrPhoneNumber);
                dataDuplicate = dataManager.checkDuplicate(nameOrPhoneNumber, "number");
                } while(dataEmpty || dataDuplicate);
                return nameOrPhoneNumber;
            case "name or phone number":
                do {
                nameOrPhoneNumber = prompt("Enter the Name or Phone Number of the contact you want to Edit: ");
                dataEmpty = dataManager.checkEmpty(nameOrPhoneNumber);
                } while(dataEmpty);
                return nameOrPhoneNumber;
        }
    },

    waitingInputScreen() {
        console.log(`
┃┃┃┏━┃┛━┏┛┛┏━ ┏━┛  ┏━┛┏━┃┏━┃  ┛┏━ ┏━┃┃ ┃━┏┛         
┃┃┃┏━┃┃ ┃ ┃┃ ┃┃ ┃  ┏━┛┃ ┃┏┏┛  ┃┃ ┃┏━┛┃ ┃ ┃          
━━┛┛ ┛┛ ┛ ┛┛ ┛━━┛  ┛  ━━┛┛ ┛  ┛┛ ┛┛  ━━┛ ┛   ┛  ┛  ┛
`)
    }
}

function handleUserInput(userInput) {
    console.clear();
    let nameOrPhoneNumber = "";
    let dataEmpty = "";
    // let dataDuplicate = "";
    let name = "";
    let phoneNumber = "";
    let index = "";
    switch (parseInt(userInput)) {
        case 0:
            return false;
        case 1:
            dataManager.waitingInputScreen();
            // refactored to userInput
            // do {
            //     name = prompt("Enter Name: ");
            //     dataEmpty = dataManager.checkEmpty(name);
            //     dataDuplicate = dataManager.checkDuplicate(name, "name")
            // } while(dataEmpty || dataDuplicate);
            // do {
            //     number = prompt("Enter number: ")
            //     dataEmpty = dataManager.checkEmpty(number);
            //     dataDuplicate = dataManager.checkDuplicate(number, "number")
            // } while(dataEmpty || dataDuplicate);
            name = dataManager.userInput("name");
            phoneNumber = dataManager.userInput("number");
            dataManager.addData(name, phoneNumber);
            console.clear();
            return true;
        case 2:
            dataManager.viewAllData();
            dataManager.waitingInputScreen();
            // refactored to userInput
            // do {
            //     nameOrPhone = prompt("Enter the Name or Phone Number of the contact you want to Edit: ");
            //     dataEmpty = dataManager.checkEmpty(nameOrPhone);
            // } while(dataEmpty);
            nameOrPhoneNumber = dataManager.userInput("name or phone number");
            dataManager.editData(nameOrPhoneNumber);
            console.clear();
            return true;
        case 3:
            dataManager.viewAllData();
            return true;
        case 4:
            dataManager.viewAllData();
            dataManager.waitingInputScreen();
            do {
                index = prompt("Enter the index number you want to Delete: ");
                dataEmpty = dataManager.checkEmpty(index);
            } while(dataEmpty);
            dataManager.deleteData(index);
            console.clear();
            return true;
        case 5:
            dataManager.waitingInputScreen();
            // refactored to userInput
            // do {
            //     nameOrPhone = prompt("Enter the Name or Phone Number of the contact you want to Search: ");
            //     dataEmpty = dataManager.checkEmpty(nameOrPhone);
            // } while(dataEmpty);
            nameOrPhoneNumber = dataManager.userInput("name or phone number");
            console.clear();
            dataManager.searchData(nameOrPhoneNumber);
            return true;
        default:
            alert("Invalid Selection.")
            return true;
    }
}

function showMenu() {
    // ASCII Art from https://patorjk.com/software/taag/
    console.log(`
 ██████  ██████  ███    ██ ████████  █████   ██████ ████████ ███████      
██      ██    ██ ████   ██    ██    ██   ██ ██         ██    ██           
██      ██    ██ ██ ██  ██    ██    ███████ ██         ██    ███████      
██      ██    ██ ██  ██ ██    ██    ██   ██ ██         ██         ██      
 ██████  ██████  ██   ████    ██    ██   ██  ██████    ██    ███████      
                                                                          
                                                                          
███    ███  █████  ██ ███    ██     ███    ███ ███████ ███    ██ ██    ██ 
████  ████ ██   ██ ██ ████   ██     ████  ████ ██      ████   ██ ██    ██ 
██ ████ ██ ███████ ██ ██ ██  ██     ██ ████ ██ █████   ██ ██  ██ ██    ██ 
██  ██  ██ ██   ██ ██ ██  ██ ██     ██  ██  ██ ██      ██  ██ ██ ██    ██ 
██      ██ ██   ██ ██ ██   ████     ██      ██ ███████ ██   ████  ██████  

                        ╔══════════════════════╗
                        ║ [1] Add Contact      ║
                        ║ [2] Edit Contact     ║
                        ║ [3] View All Contacts║
                        ║ [4] Delete Contact   ║
                        ║ [5] Search Contact   ║
                        ║ [0] Exit             ║
                        ╚══════════════════════╝
`);         
    let userInput = prompt ("Enter your selection from 1-5 or 0 to exit:");
    let toLoop = handleUserInput(userInput);
    return toLoop
}

function main() {
    while(showMenu());
}

main();