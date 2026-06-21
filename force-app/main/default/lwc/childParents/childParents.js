import { LightningElement } from 'lwc';

export default class ChildParents extends LightningElement {
    valueFromChild
    handleMessage(event){
        this.valueFromChild = event.detail;
    }
}