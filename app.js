const mongoose = require('mongoose');
const Employee = require('./employee');

const uri =  "mongodb://root:MjQ1MDYtbGF2YW55@localhostu:27017";

mongoose.connect(uri,{'dbName':'employeeDB'});

Employee.find().then((data)=>{
            console.log(data);
            mongoose.connection.close()
        })
