const test=require('node:test');const assert=require('node:assert/strict');const {validate}=require('../server');
test('accepts a valid 15-hospital-management record',()=>assert.equal(validate({"patientName":"Sample Patient","doctor":"Dr Test","time":"10:00","status":"scheduled"}),null));
test('rejects missing required fields',()=>assert.match(validate({}),/Missing field/));
test('rejects unknown fields',()=>assert.match(validate({unexpected:true}),/Unknown field/));
test('rejects empty strings',()=>assert.match(validate({"patientName":''},true),/cannot be empty/));
