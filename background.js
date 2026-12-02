// Download API is only available in extension contexts. Confirm terminal state.
chrome.runtime.onMessage.addListener((msg,sender,respond)=>{
  if(msg.action!=='batch-download') return;
  if(!sender.tab?.url?.startsWith('https://chatgpt.com/') || typeof msg.url!=='string' || !msg.url.startsWith('blob:https://chatgpt.com/') ||
     typeof msg.filename!=='string' || !msg.filename.startsWith('chatgpt-run-') || msg.filename.split('/').some(s=>!s||s==='.'||s==='..'||s.includes('\\'))) {
    respond({ok:false,error:'Invalid export download request'}); return;
  }
  (async()=>{
    let id;
    try {
      id=await chrome.downloads.download({url:msg.url,filename:msg.filename,conflictAction:'overwrite',saveAs:false});
      // A live message channel keeps this request associated with its source tab.
      for(;;) {
        const [item]=await chrome.downloads.search({id});
        if(!item) throw new Error('Download disappeared');
        if(item.state==='complete') {respond({ok:true,id});return;}
        if(item.state==='interrupted') throw new Error(item.error||'Download interrupted');
        await new Promise(r=>setTimeout(r,500));
      }
    } catch(e){respond({ok:false,id,error:e.message});}
  })();
  return true;
});
