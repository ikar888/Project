let dataPhoneBook = {};

const dataManager = {
  idNumber: 1,
  addData(name, phone) {
    dataPhoneBook[dataManager.idNumber++] = { name, phone };
    alert(`Name: ${name} Phone Number: ${phone} added successfully!`);
  },
  
  isNameValid(dataPhoneBook, nameOrPhone) {
        return dataPhoneBook.toLowerCase() === nameOrPhone.toLowerCase() || dataPhoneBook.phone === nameOrPhone
  },

  editData(nameOrPhone) {
    let contactFound = false;
    let userInput = "";
    let dataDuplicate = "";
    let dataEmpty = "";
    for (let i = 1; i < dataManager.idNumber; i++) {
      if (dataPhoneBook[i] === undefined) {
        ++i;
      }
      try {
        if (dataManager.isNameValid(dataPhoneBook[i].name, nameOrPhone)) {
          if (dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase()) {
            do {
              userInput = prompt("Enter the new Name: ");
              dataEmpty = dataManager.checkEmpty(userInput);
              dataDuplicate = dataManager.checkDuplicate(userInput, "name");
            } while (dataDuplicate || dataEmpty);
            dataPhoneBook[i].name = userInput;
            alert(
              `Name: ${nameOrPhone} updated to ${dataPhoneBook[i].name} successfully!
Name: ${dataPhoneBook[i].name} Phone Number: ${dataPhoneBook[i].phone}`
            );
            return;
          } else {
            do {
              userInput = prompt("Enter the new Phone Number: ");
              dataEmpty = dataManager.checkEmpty(userInput);
              dataDuplicate = dataManager.checkDuplicate(userInput, "number");
            } while (dataDuplicate || dataEmpty);
            dataPhoneBook[i].phone = userInput;
            alert(
              `Phone Number: ${nameOrPhone} updated to ${dataPhoneBook[i].phone} successfully!
Name: ${dataPhoneBook[i].name} Phone Number: ${dataPhoneBook[i].phone}`
            );
            return;
          }
        }
      } catch {
        alert("Contact not Found!");
        return;
      }
    }
    if (!contactFound) {
      alert("Contact not Found!");
    }
  },

  viewAllData() {
    if (!Object.entries(dataPhoneBook).length) {
      alert("Empty Contacts!");
      return;
    }
    console.table(dataPhoneBook);
  },

  deleteData(index) {
    if (dataPhoneBook[index] !== undefined) {
      alert(
        `Name: ${dataPhoneBook[index].name} Phone Number: ${dataPhoneBook[index].phone} successfully deleted!`
      );
      delete dataPhoneBook[index];
    } else {
      alert("Contact not Found!");
    }
  },

  searchData(nameOrPhone) {
    let contactFound = false;
    if (!Object.entries(dataPhoneBook).length) {
      alert("Empty Contacts!");
      return;
    }
    for (let i = 1; i < dataManager.idNumber; i++) {
      if (dataPhoneBook[i] === undefined) {
        ++i;
      }
      try {
        if (
          dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase() ||
          dataPhoneBook[i].phone === nameOrPhone
        ) {
          console.table(dataPhoneBook[i]);
          return;
        }
      } catch {
        alert("Contact not Found!");
        return;
      }
    }
    if (!contactFound) {
      alert("Contact not Found!");
    }
  },

  checkDuplicate(nameOrPhone, keyword) {
    for (let i = 1; i < dataManager.idNumber; i++) {
      try {
        if (dataPhoneBook[i] === undefined) {
          ++i;
        }
        if (
          dataPhoneBook[i].name.toLowerCase() === nameOrPhone.toLowerCase() &&
          keyword === "name"
        ) {
          alert("Duplicate Name");
          return true;
        } else if (dataPhoneBook[i].phone === nameOrPhone && keyword === "number") {
          alert("Duplicate Phone Number");
          return true;
        }
      } catch {
        return false;
      }
    }
  },

  checkEmpty(nameOrPhone) {
    if (
      nameOrPhone === null ||
      nameOrPhone === "" ||
      nameOrPhone === null ||
      nameOrPhone === ""
    ) {
      alert("Invalid Input!");
      return true;
    } else return false;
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
        } while (dataEmpty || dataDuplicate);
        return nameOrPhoneNumber;
      case "number":
        do {
          nameOrPhoneNumber = prompt("Enter number: ");
          dataEmpty = dataManager.checkEmpty(nameOrPhoneNumber);
          dataDuplicate = dataManager.checkDuplicate(nameOrPhoneNumber, "number");
        } while (dataEmpty || dataDuplicate);
        return nameOrPhoneNumber;
      case "name or phone number":
        do {
          nameOrPhoneNumber = prompt(
            "Enter the Name or Phone Number of the contact you want to Edit: "
          );
          dataEmpty = dataManager.checkEmpty(nameOrPhoneNumber);
        } while (dataEmpty);
        return nameOrPhoneNumber;
    }
  },

  waitingInputScreen() {
    console.log(`
┃┃┃┏━┃┛━┏┛┛┏━ ┏━┛  ┏━┛┏━┃┏━┃  ┛┏━ ┏━┃┃ ┃━┏┛         
┃┃┃┏━┃┃ ┃ ┃┃ ┃┃ ┃  ┏━┛┃ ┃┏┏┛  ┃┃ ┃┏━┛┃ ┃ ┃          
━━┛┛ ┛┛ ┛ ┛┛ ┛━━┛  ┛  ━━┛┛ ┛  ┛┛ ┛┛  ━━┛ ┛   ┛  ┛  ┛
`);
  }
};

function handleUserInput(userInput) {
  console.clear();
  let nameOrPhoneNumber = "";
  let dataEmpty = "";
  let name = "";
  let phoneNumber = "";
  let index = "";
  switch (parseInt(userInput)) {
    case 0:
      return false;
    case 1:
      dataManager.waitingInputScreen();
      name = dataManager.userInput("name");
      phoneNumber = dataManager.userInput("number");
      dataManager.addData(name, phoneNumber);
      console.clear();
      return true;
    case 2:
      dataManager.viewAllData();
      dataManager.waitingInputScreen();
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
      } while (dataEmpty);
      dataManager.deleteData(index);
      console.clear();
      return true;
    case 5:
      dataManager.waitingInputScreen();
      nameOrPhoneNumber = dataManager.userInput("name or phone number");
      console.clear();
      dataManager.searchData(nameOrPhoneNumber);
      return true;
    default:
      alert("Invalid Selection.");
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
  let userInput = prompt("Enter your selection from 1-5 or 0 to exit:");
  let toLoop = handleUserInput(userInput);
  return toLoop;
}

function main() {
  while (showMenu());
}

main();