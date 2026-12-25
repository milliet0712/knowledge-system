// Old bookmarks keep their fragment. Never forward local records or credentials.
if(location.origin==='https://milliet0712.github.io' && location.pathname.startsWith('/knowledge-system/') && !new URLSearchParams(location.search).has('legacy')){
 const entry=location.pathname.match(/\/entry\/([\w-]+)\.html$/)?.[1]
 const route=entry&&entry!=='index'?'#/e/'+entry:location.hash.startsWith('#/')?location.hash:'#/'
 location.replace('https://zhiyu-study.milliet073.workers.dev/'+route)
}
