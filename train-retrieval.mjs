import { trainTopicModel, createRetriever, evaluateRetrieval } from './retrieval.mjs';

const model=trainTopicModel();
const report=evaluateRetrieval(createRetriever(model));
console.log(JSON.stringify({trainingExamples:model.samples,hiddenLayers:[18,12],...report},null,2));
