import test from 'node:test'
import assert from 'node:assert/strict'
import {metrics} from '../src/utils/metrics.js'

test('pending contacts only affect processing progress',()=>{
  assert.deepEqual(metrics({sent:9,failed:1,total:40}),{rate:90,label:'90%',progress:25})
})
test('empty campaigns have no acceptance rate',()=>{
  assert.equal(metrics({sent:0,failed:0,total:0}).label,'—')
})
test('all failures still finish processing',()=>{
  assert.deepEqual(metrics({sent:0,failed:5,total:5}),{rate:0,label:'0%',progress:100})
})
