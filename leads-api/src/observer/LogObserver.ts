import { Observer } from "./Observer";

export class LogObserver implements Observer {
  update(lead: any) {
    console.log("Lead atualizada:", lead);
  }
}