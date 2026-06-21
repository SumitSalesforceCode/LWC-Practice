import { LightningElement } from 'lwc';

export default class Child2ParentToday extends LightningElement {
    textVal = ''
    handleChange(event){
        this.textVal = event.target.value
    }


    handleClick(){
        const eve = new CustomEvent('select',{
            detail:this.textVal
        })
        this.dispatchEvent(eve)
    }
    // handleClick(){
    //     const ev = new CustomEvent('Selection',{
    //         detail: this.textVal;
    //     } )
    //     this.dispatchEvent(eve);
    // }
}