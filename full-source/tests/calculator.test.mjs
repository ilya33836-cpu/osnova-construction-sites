import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,validateLead} from '../src/logic.mjs';

test('estimate grows with area and separates works from materials',()=>{
  const a=estimate({area:50,type:'apartment',level:'comfort',materials:true});
  assert.equal(a.work,900000);assert.equal(a.materials,450000);assert.equal(a.total,1350000);
  assert.equal(estimate({area:100,type:'apartment',level:'comfort',materials:true}).total,2700000);
});
test('facade and commercial selections produce distinct estimates',()=>{
  assert.equal(estimate({area:100,type:'facade',level:'standard',materials:false}).total,350000);
  assert.equal(estimate({area:100,type:'commercial',level:'standard',materials:false}).total,1200000);
});
test('invalid area or unknown choices cannot produce a quotation',()=>{
  for(const area of [0,-5,10001,NaN,''])assert.throws(()=>estimate({area,type:'apartment',level:'standard'}));
  assert.throws(()=>estimate({area:50,type:'unknown',level:'standard'}));
});
test('demo enquiry requires consent and a valid phone, accepts Russian formats',()=>{
  assert.equal(validateLead({name:'Илья',phone:'+7 (999) 123-45-67',consent:true}).ok,true);
  assert.equal(validateLead({name:'Илья',phone:'89991234567',consent:true}).ok,true);
  assert.equal(validateLead({name:'Илья',phone:'123',consent:true}).ok,false);
  assert.equal(validateLead({name:'Илья',phone:'+79991234567',consent:false}).ok,false);
  assert.equal(validateLead({name:' ',phone:'+79991234567',consent:true}).ok,false);
});
