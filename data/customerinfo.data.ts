import { CustomerInfo } from "./customerinfo.type";
import { faker } from "@faker-js/faker";

export function createFakeCustomerData(): CustomerInfo{

    return{

    name: faker.person.firstName(),
    email:faker.internet.email(),
    country_id: '103',
    accountType:'1',
    password: "Plugins@007",
    confirmPassword:"Plugins@007",
    

    }
}