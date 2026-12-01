// Strict subset first, strict superset second. These labels have no engine dependency.
const type = type => ({type});
const obj = (properties, required = [], additionalProperties = true) =>
  ({type:'object', properties, required, additionalProperties});
const array = items => ({type:'array', items});
const string = type('string'), integer = type('integer'), number = type('number');
const families = [
  ['fraction', integer, number, 'Numbers include fractions.'],
  ['nullable', string, type(['null','string']), 'Null is distinct from a string.'],
  ['union', type(['boolean','integer']), type(['boolean','number']), 'Only the numeric branch gains fractions.'],
  ['enumeration', {type:'string',enum:['paid']}, {type:'string',enum:['paid','refunded']}, 'A consumer can receive an additional enum member.'],
  ['enum-removed', {type:'integer',enum:[0,1]}, integer, 'Integers outside the two values are admitted.'],
  ['floor', {...number,minimum:2}, number, 'Removing the lower bound admits negative values.'],
  ['ceiling', {...integer,maximum:0}, {...integer,maximum:3}, 'Integers above zero distinguish the ranges.'],
  ['interval', {...integer,minimum:4,maximum:7}, {...integer,minimum:2,maximum:7}, 'The unchanged upper bound permits the new lower endpoint.'],
  ['empty-string', {...string,minLength:1}, string, 'Only the larger language includes an empty string.'],
  ['length-cap', {...string,maxLength:2}, {...string,maxLength:3}, 'Length three is admissible only on one side.'],
  ['empty-array', {...array(integer),minItems:1}, array(integer), 'An empty list has no item that could violate its item rule.'],
  ['list-cap', {...array(string),maxItems:1}, {...array(string),maxItems:2}, 'Two valid strings exceed the smaller cap.'],
  ['typed-items', array(integer), array({}), 'Noninteger elements distinguish the lists.'],
  ['required',obj({id:integer},['id']),obj({id:integer}), 'An absent id differs from an optional typed id.'],
  ['null-or-absent',obj({id:type('null')},['id']),obj({id:type('null')}), 'Explicit null satisfies presence, omission does not.'],
  ['closed-field',obj({},[],false),obj({id:integer},[],false),'Closed objects admit only declared names.'],
  ['open-field',obj({id:integer}),obj({}), 'An undeclared field on an open object can take any value.'],
  ['extra-fields',obj({id:integer},['id'],false),obj({id:integer},['id']), 'Both require id but only the open contract permits extra fields.'],
  ['required-undeclared',obj({},['id']),obj({}), 'Required applies even without a properties entry.'],
  ['empty-language', {...number,minimum:2,maximum:1}, {...number,minimum:1,maximum:1}, 'Only the latter interval contains one.'],
  ['enum-intersection', {...integer,enum:[0,2],minimum:1}, {...integer,enum:[0,2]}, 'The minimum removes zero from a finite domain.'],
  ['nested-item', array(obj({id:integer},['id'])), array(obj({id:number},['id'])), 'A fraction must occur inside a complete array element.'],
  ['nullable-list', array(string), array(type(['string','null'])), 'A null element differs from a null array.'],
  ['literal-dot', obj({'a.b':integer},['a.b']),obj({'a.b':number},['a.b']), 'The dot belongs to one property name.'],
  ['vocabulary', type('boolean'), {}, 'An empty schema accepts all JSON types.']
];
const contexts = [s=>s,s=>obj({value:s,tag:string},['tag','value']),s=>array(s),
  s=>obj({events:{...array(s),minItems:2}},['events'])];
export const cases=[];
function row(id, baseline, candidate, direction, expected, reason, holdout) {
  cases.push({id,baseline,candidate,direction,expected,reason,split:holdout?'holdout':'development'});
}
for (const [i,[id,narrow,wide,reason]] of families.entries()) {
  const holdout = i % 5 === 4;
  for (const [j,wrap] of contexts.entries()) {
    const direction=(i+j)%2?'request':'response';
    const left=wrap(direction==='request'?wide:narrow), right=wrap(direction==='request'?narrow:wide);
    row(id+'-break-'+j,left,right,direction,'BREAKING',reason,holdout);
    if(j<3) row(id+'-compatible-'+j,left,right,direction==='request'?'response':'request','WARNING',reason,holdout);
  }
  row(id+'-description', narrow,{...narrow,description:'Public API'},'request','SAFE','Description is an annotation.',holdout);
  row(id+'-ordering', contexts[1](wide), obj({tag:string,value:wide},['value','tag']), 'response','SAFE','Property and required-list order have no validation meaning.',holdout);
}
const exclusions = {allOf:[{}], anyOf:[{}], oneOf:[{}], not:{}, if:{}, then:{}, else:{}, contains:{},
  pattern:'^x',format:'email',multipleOf:2,uniqueItems:true,minProperties:1,maxProperties:2,
  patternProperties:{x:{}},additionalProperties:{type:'string'},items:[{}],dependencies:{a:['b']},
  propertyNames:{type:'string'},exclusiveMinimum:0,exclusiveMaximum:3,unevaluatedProperties:false,
  dependentSchemas:{a:{}},prefixItems:[{}],$ref:'#'};
for(const [i,[key,value]] of Object.entries(exclusions).entries())
  row('excluded-'+key,{}, {[key]:value}, i%2?'request':'response','INCOMPLETE','Outside the frozen analyzer subset: '+key,i%5===4);
