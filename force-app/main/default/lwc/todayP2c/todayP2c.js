import { LightningElement } from 'lwc';

export default class TodayP2c extends LightningElement {
    messageFromParent = '';
    handleChange(event){
       this.messageFromParent = event.target.value;
    }
}