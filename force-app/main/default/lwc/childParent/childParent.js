import { LightningElement } from 'lwc';

export default class ChildParent extends LightningElement {
      handleMessage() {
        console.log('Message received from Child');
    }
}