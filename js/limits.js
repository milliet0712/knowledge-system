// The same limits and reset date are used in the Worker and in the study interface.
export const limits={review:20,quiz:5}
export const studyDate=(ms=Date.now())=>new Date(ms+28800000).toISOString().slice(0,10)
