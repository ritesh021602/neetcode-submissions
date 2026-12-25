class TimeMap {
    
    constructor() {
        this.keyStore = {};
    }
    set(key, value, timestamp) {
        if( this.keyStore[key])this.keyStore[key][timestamp]=value
        else{
            this.keyStore = {
                ...this.keyStore,
                [key]:{
                    [timestamp]:value
                }
            }
        }
        
    }
    get(key, timestamp) {
        if(!this.keyStore[key])return ""
        for(let i=timestamp;i>=0;i--){
            if(this.keyStore[key][i]!==undefined){
                return this.keyStore[key][i]
            }
        }
        return ""
    }
}
