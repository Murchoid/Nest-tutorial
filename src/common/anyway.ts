import { Injectable } from "@nestjs/common";

@Injectable()
export class Anyway {
    sayHello() {
        console.log("Holleo pookie");
    }
}