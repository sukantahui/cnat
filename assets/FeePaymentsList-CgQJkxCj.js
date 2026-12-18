import{b as m,j as e,bm as N}from"./vendor-react-core-ChRuzK86.js";import{u as q,a as ks,F as Ps,w as As}from"./vendor-docs-DXUx1i-J.js";import{t as Ls,b as Ms,a as Is}from"./vendor-canvas-Bt89dFxn.js";import{a as U}from"./index-ClsZxnRJ.js";import{l as $s}from"./loginService-1PYRgIld.js";import{s as Ts}from"./studentService-CW2dHaUc.js";import{A as Fs,E as _s}from"./AdmissionStatusModal--h81P3Pb.js";import{E as Rs}from"./EditFeePaymentModal-D-BnEF9P.js";import{c as fe}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{p as ve}from"./paid-stamp-DDbnMIS8.js";import{e as Os,L as Ft}from"./vendor-router-Bx6Zk7EV.js";import{eu as Qe,as as _t,l as Z,by as z,D as Rt,a9 as ge,R as ee,ew as Ge,db as Je,s as we,_ as Ce,X as H,C as Es,dW as Y,d_ as Ke,cx as Xe,g as Us,j as Se,ej as zs,ck as Ze,aU as Bs,a2 as Ws,a1 as Vs,b3 as qs}from"./vendor-icons-DglONwLN.js";import{A as De,m as Ne}from"./vendor-motion-OS3QA74N.js";import"./vendor-katex-DazaO9SY.js";import"./vendor-prism-BM9Myt4o.js";import"./study-python-001_006_segment1-test-shared-BSVw0Rrz.js";import"./admissionService-2UXeNCDm.js";import"./courseService-C3wkfOqF.js";import"./simpleFeesReceiptService-CSQ14hGS.js";const ke="/assets/CNAT_QR-DbQJp68-.jpeg",Pe="/assets/instructor-sign-BkfToK2y.png";function ma(){const[Ae]=Os(),Le=Ae.get("studentId"),Me=Ae.get("admissionId"),Ot=Ae.get("search"),[k,et]=m.useState([]),[Ie,tt]=m.useState(!0),[E,ce]=m.useState(Ot||""),[Q,M]=m.useState("ALL"),[G,I]=m.useState("ALL"),[$e,Et]=m.useState("date"),[ye,Ut]=m.useState("desc"),[y,$]=m.useState("ALL"),[x,me]=m.useState(null),[zt,st]=m.useState(null),[F,at]=m.useState(null),[je,Bt]=m.useState(""),[Te,Wt]=m.useState(""),[Fe,Vt]=m.useState(""),[_e,qt]=m.useState(""),[nt,ot]=m.useState(!1),[rt,lt]=m.useState(!1),te=m.useRef(null),[Ht,se]=m.useState(!1),[R,ae]=m.useState([]),[it,ne]=m.useState(!1),[j,xe]=m.useState(null),[oe,B]=m.useState(""),[dt,Yt]=m.useState("Cash"),[ct,Qt]=m.useState(new Date().toISOString().split("T")[0]),[mt,xt]=m.useState(!1),[Re,ut]=m.useState(""),[i,Gt]=m.useState(null),[pt,ht]=m.useState(!1),[Jt,Oe]=m.useState(!1),[Kt,Ee]=m.useState(!1),[_,Ue]=m.useState(""),[Xt,re]=m.useState(!1),[ze,bt]=m.useState(!1),[P,Zt]=m.useState({summary:{},students:[],enrollments:[]}),[ue,ft]=m.useState("STUDENT"),[C,le]=m.useState("DUES_ONLY"),[W,gt]=m.useState(""),[es,Nt]=m.useState({}),[ts,yt]=m.useState(null),[ss,jt]=m.useState(!1),[as,vt]=m.useState(null),[ns,wt]=m.useState(!1),[os,Ct]=m.useState(null),[rs,St]=m.useState(!1),Be=t=>{Ct(t),St(!0)},ls=t=>{const s=t?.id||t?.receiptId;if(et(a=>a.map(o=>String(o.id||o.receiptId)===String(s)?{...o,...t}:o)),x&&String(x.id||x.receiptId)===String(s)&&me(a=>({...a,...t})),i&&i.admission){const a=i.admission.admissionId||i.admission.id;O(a)}},is=t=>{vt(t),wt(!0)},ds=t=>{const s=t?.admissionId||t?.id;i&&String(i.admission?.admissionId||i.admission?.id)===String(s)&&O(s),pe(),ae(a=>a.map(o=>String(o.admissionId||o.id)===String(s)?{...o,...t,courseFees:t.courseFees,admissionDate:t.admissionDate,completionDate:t.completionDate,courseStatusId:t.courseStatusId,feeModesId:t.feeModesId}:o))},We=t=>{yt({admissionId:t.admissionId||t.id,admissionNumber:t.admissionNumber||t.admissionNo,studentName:t.studentName||t.student?.name||t.student?.studentName||t.student?.student_name,courseName:t.courseName||t.course?.name||t.course?.courseName||t.course?.course_name,admissionDate:t.admissionDate||t.admission_date,completionDate:t.completionDate||t.completion_date,courseStatusId:t.courseStatusId||t.course_status_id||t.courseStatus?.id||(t.courseStatusName==="Completed"||t.courseStatus?.statusName==="Completed"?2:t.courseStatusName==="Incomplete"||t.courseStatus?.statusName==="Incomplete"?3:1)}),jt(!0)},cs=({admissionId:t,courseStatusId:s,courseStatusName:a,completionDate:o})=>{i&&String(i.admission?.admissionId||i.admission?.id)===String(t)&&O(t),pe(),ae(r=>r.map(n=>String(n.admissionId||n.id)===String(t)?{...n,courseStatusId:s,courseStatus:{...n.courseStatus||{},id:s,courseStatusName:a,statusName:a},completionDate:o}:n))},J=m.useMemo(()=>{if(!_.trim())return R;const t=_.trim().toLowerCase(),s=t.replace(/^#/,"");return R.filter(a=>{const o=(a.student?.studentName||a.student?.student_name||"").toLowerCase(),r=(a.admissionNumber||"").toLowerCase(),n=(a.student?.registrationNumber||a.student?.registration_number||"").toLowerCase(),c=(a.student?.whatsapp||a.student?.phone1||"").toLowerCase(),l=(a.course?.courseName||a.course?.course_name||"").toLowerCase(),d=(a.course?.courseCode||a.course?.course_code||"").toLowerCase(),h=String(a.admissionId||a.id||"");return h===s||h.includes(s)||r.includes(t)||n.includes(t)||o.includes(t)||c.includes(t)||l.includes(t)||d.includes(t)})},[R,_]);m.useEffect(()=>{(async()=>{try{const a=await(await fetch(fe)).blob(),o=new FileReader;o.onloadend=()=>Bt(o.result),o.readAsDataURL(a);const n=await(await fetch(ve)).blob(),c=new FileReader;c.onloadend=()=>Wt(c.result),c.readAsDataURL(n);try{const p=await(await fetch(Pe)).blob(),v=new FileReader;v.onloadend=()=>Vt(v.result),v.readAsDataURL(p)}catch(u){console.warn("Signature preload note:",u)}const d=await(await fetch(ke)).blob(),h=new FileReader;h.onloadend=()=>qt(h.result),h.readAsDataURL(d)}catch(s){console.error("Error pre-loading voucher images:",s)}})()},[]),m.useEffect(()=>{(async()=>{try{const s=await $s.currentUser();s?.status&&s.data&&at(s.data)}catch{try{const s=localStorage.getItem("user");s&&at(JSON.parse(s))}catch{}}})()},[]);const pe=async()=>{tt(!0);try{const t=await U.get("/fees-receipts");let s=[];t.data?.status&&Array.isArray(t.data.data)||Array.isArray(t.data?.data)?s=t.data.data:Array.isArray(t.data)&&(s=t.data),et(s)}catch(t){console.error("Error loading fee receipts:",t),N.fire({icon:"error",title:"Failed to Load Payments",text:t.response?.data?.message||"Could not retrieve fee receipts from server.",background:"#0f172a",color:"#f8fafc",confirmButtonColor:"#2563eb"})}finally{tt(!1)}};m.useEffect(()=>{pe()},[]),m.useEffect(()=>{if(k.length){if(Le){const t=k.find(s=>String(s.studentId||s.student_id||s.student?.id)===String(Le));if(t){const s=t.studentName||t.student_name||t.student?.student_name;s&&!E&&ce(s)}}else if(Me){const t=k.find(s=>String(s.admissionId||s.admission_id||s.admission?.id)===String(Me));if(t){const s=t.studentName||t.student_name||t.student?.student_name;s&&!E&&ce(s)}}}},[k,Le,Me]);const K=m.useMemo(()=>k.filter(t=>{if(y==="MONTHLY"){if((t.feeType||t.fee_type||"").toLowerCase()!=="monthly")return!1}else if(y==="NON_MONTHLY"){if((t.feeType||t.fee_type||"").toLowerCase()==="monthly")return!1}else if(y==="CASH"){if((t.paymentMode||t.payment_mode||"").toLowerCase()!=="cash")return!1}else if(y==="UPI"){const a=(t.paymentMode||t.payment_mode||"").toLowerCase();if(!a.includes("upi")&&!a.includes("online"))return!1}else if(y==="TODAY"){const a=new Date().toISOString().split("T")[0];if((t.paymentDate||t.payment_date||t.createdAt||"").split("T")[0]!==a)return!1}const s=E.toLowerCase().trim();if(s){const a=(t.receiptNo||t.receipt_no||"").toLowerCase(),o=(t.studentName||t.student_name||t.student?.student_name||"").toLowerCase(),r=(t.registrationNumber||t.registration_number||t.student?.registration_number||"").toLowerCase(),n=(t.studentPhone||t.phone||t.student?.whatsapp||t.student?.phone||"").toLowerCase(),c=(t.courseName||t.course_name||t.course?.course_name||"").toLowerCase(),l=(t.paymentMode||t.payment_mode||"").toLowerCase(),d=(t.coveragePeriodText||"").toLowerCase();if(!(a.includes(s)||o.includes(s)||r.includes(s)||n.includes(s)||c.includes(s)||l.includes(s)||d.includes(s)))return!1}if(Q!=="ALL"){const a=(t.paymentMode||t.payment_mode||"").toLowerCase();if(Q.toLowerCase()!==a)return!1}if(G!=="ALL"){const a=(t.feeType||t.fee_type||"").toLowerCase();if(G.toLowerCase()!==a)return!1}return!0}).sort((t,s)=>{if($e==="amount"){const r=Number(t.amountPaid||t.amount_paid||0),n=Number(s.amountPaid||s.amount_paid||0);return ye==="asc"?r-n:n-r}const a=new Date(t.paymentDate||t.payment_date||t.createdAt||t.created_at).getTime(),o=new Date(s.paymentDate||s.payment_date||s.createdAt||s.created_at).getTime();return ye==="asc"?a-o:o-a}),[k,y,E,Q,G,$e,ye]),S=m.useMemo(()=>{let t=0,s=0,a=0,o=0,r=0,n=0,c=0,l=0,d=0,h=0,u=0,p=0;const v=new Date().toISOString().split("T")[0];return k.forEach(f=>{const b=Number(f.amountPaid||f.amount_paid||0),D=(f.paymentMode||f.payment_mode||"").toLowerCase(),w=(f.feeType||f.fee_type||"").toLowerCase(),g=(f.paymentDate||f.payment_date||f.createdAt||"").split("T")[0];t+=b,D==="cash"?(s+=b,a++):D.includes("upi")||D.includes("online")?(o+=b,r++):n+=b,w==="monthly"?(c+=b,l++):(d+=b,h++),g===v&&(u++,p+=b)}),{totalCount:k.length,totalAmount:t,cashAmount:s,cashCount:a,upiAmount:o,upiCount:r,bankAmount:n,monthlyTotal:c,monthlyCount:l,lumpSumTotal:d,lumpSumCount:h,todayCount:u,todayAmount:p}},[k]),ms=m.useMemo(()=>K.reduce((t,s)=>t+Number(s.amountPaid||s.amount_paid||0),0),[K]),xs=t=>{navigator.clipboard.writeText(t),st(t),setTimeout(()=>st(null),1500)},us=()=>{if(K.length===0){N.fire({icon:"info",title:"No Data to Export",text:"There are no payment receipts matching your current filters.",background:"#0f172a",color:"#f8fafc"});return}const t=K.map((n,c)=>({"SL #":c+1,"Receipt Number":n.receiptNo||n.receipt_no,"Payment Date":n.paymentDate?new Date(n.paymentDate).toLocaleDateString():"","Student Name":n.studentName||n.student_name,"Registration Number":n.registrationNumber||n.registration_number,"Course Program":n.courseName||n.course_name,"Fee Type":(n.feeType||n.fee_type)==="monthly"?"Monthly":"Course Fees (Lump sum)","Payment Mode":n.paymentMode||n.payment_mode,"Amount Paid (₹)":Number(n.amountPaid||n.amount_paid||0),"Coverage Period":be(n),"Collected By":n.collectedBy||"Admin"})),s=q.json_to_sheet(t),a=q.book_new();q.book_append_sheet(a,s,"Fee Payments");const o=ks(a,{bookType:"xlsx",type:"array"}),r=new Blob([o],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8"});Ps.saveAs(r,`CNAT_Fee_Payments_${new Date().toISOString().split("T")[0]}.xlsx`)},ps=()=>{window.print()},Dt=t=>{if(!t||isNaN(t))return"";if(t=Math.floor(Number(t)),t===0)return"Zero Only";const s=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],o=["Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],r=d=>d===0?"":d<10?s[d]:d<20?o[d-10]:a[Math.floor(d/10)]+(d%10?" "+s[d%10]:""),n=d=>{if(d===0)return"";if(d<100)return r(d);const h=Math.floor(d/100),u=d%100;return s[h]+" Hundred"+(u?" and "+r(u):"")};let c="",l=t;if(l>=1e7){const d=Math.floor(l/1e7);c+=r(d)+" Crore",l%=1e7,l>0&&(c+=" ")}if(l>=1e5){const d=Math.floor(l/1e5);c+=r(d)+" Lakh",l%=1e5,l>0&&(c+=" ")}if(l>=1e3){const d=Math.floor(l/1e3);c+=n(d)+" Thousand",l%=1e3,l>0&&(c+=" ")}return l>0&&(c+=n(l)),c+" Only"},kt=()=>x?.collectedBy||x?.collected_by?x.collectedBy||x.collected_by:F?.student_name||F?.name?F.student_name||F.name:F?.email?F.email.split("@")[0]:"Accounts Section",Pt=()=>x?.collectorDesignation||x?.collector_designation?x.collectorDesignation||x.collector_designation:F?.role||F?.userType&&F.userType.userTypeName?F.role||F.userType.userTypeName:"Accounts Department",hs=async()=>{if(se(!0),ut(""),R.length===0){ne(!0);try{const t=await U.get("/admissions"),s=t?.data?.data||t?.data||[],a=Array.isArray(s)?s.filter(o=>o.student&&o.course):[];ae(a)}catch(t){console.error("Failed to load admissions:",t),N.fire({icon:"error",title:"Failed to load admissions",text:"Could not load admitted students. Please try again.",background:"#0f172a",color:"#f8fafc"})}finally{ne(!1)}}},Ve=t=>{if(!t||!t.student||!t.course)return null;const s=t.student.id,a=t.course.id,o=Number(t.feeModesId)===1||t.feeModeName?.toLowerCase().includes("monthly"),r=Number(t.courseFees||t.course?.courseFees||600),c=k.filter(l=>(l.studentId===s||l.student_id===s)&&(l.courseId===a||l.course_id===a)).reduce((l,d)=>l+Number(d.amountPaid||d.amount_paid||0),0);if(o){const l=r>0?r:600,d=Math.floor(c/l),h=new Date(t.admissionDate||new Date),u=[];for(let f=0;f<d;f++){const b=new Date(h);b.setMonth(b.getMonth()+f),u.push(b.toLocaleDateString("en-IN",{month:"long",year:"numeric"}))}const p=new Date(h);p.setMonth(p.getMonth()+d);const v=p.toLocaleDateString("en-IN",{month:"long",year:"numeric"});return{isMonthly:!0,monthlyRate:l,previousPaid:c,monthsCleared:d,clearedMonthsList:u,nextDueMonth:v,suggestedAmount:l,admissionDate:t.admissionDate}}else{const l=r,d=Math.max(0,l-c);return{isMonthly:!1,totalCourseFee:l,previousPaid:c,balanceDue:d,suggestedAmount:d,isPaidInFull:d<=0,admissionDate:t.admissionDate}}},bs=t=>{xe(t);const s=Ve(t);s&&B(s.suggestedAmount>0?s.suggestedAmount.toString():"")},fs=(t,s)=>{if(!t||!t.isMonthly||!s||Number(s)<=0)return[];const a=Math.floor(Number(s)/t.monthlyRate);if(a<=0)return[];const o=new Date(t.admissionDate||new Date),r=t.monthsCleared,n=[];for(let c=0;c<a;c++){const l=new Date(o);l.setMonth(l.getMonth()+r+c),n.push(l.toLocaleDateString("en-IN",{month:"long",year:"numeric"}))}return n},gs=async t=>{if(t.preventDefault(),!j){N.fire({icon:"warning",title:"Select Student",text:"Please select an admitted student first.",background:"#0f172a",color:"#f8fafc"});return}const s=Number(oe);if(!s||s<=0){N.fire({icon:"warning",title:"Invalid Amount",text:"Please enter a valid payment amount.",background:"#0f172a",color:"#f8fafc"});return}const a=Ve(j);if(a?.isMonthly&&s<a.monthlyRate){N.fire({icon:"warning",title:"Amount Less than Monthly Fee",text:`Monthly installment is ₹${a.monthlyRate}. Amount paid cannot be less than ₹${a.monthlyRate}.`,background:"#0f172a",color:"#f8fafc"});return}xt(!0);try{const o={student_id:j.student.id,course_id:j.course.id,fee_type:a?.isMonthly?"monthly":"non_monthly",amount_paid:s,payment_date:ct,payment_mode:dt},r=await U.post("/fees-receipts",o),n=r?.data?.data||r?.data;await pe(),se(!1),xe(null),B(""),N.fire({icon:"success",title:"Fee Payment Recorded!",text:`Receipt #${n?.receiptNo||n?.receipt_no||"Issued"} recorded successfully. Opening voucher...`,timer:1600,showConfirmButton:!1,background:"#0f172a",color:"#f8fafc"}),n&&me(n)}catch(o){console.error("Failed to record fee payment:",o);const r=o.response?.data?.message||o.response?.data?.data||"Failed to record payment. Please check required fields.";N.fire({icon:"error",title:"Payment Recording Failed",text:typeof r=="string"?r:JSON.stringify(r),background:"#0f172a",color:"#f8fafc"})}finally{xt(!1)}},O=async t=>{if(t){ht(!0);try{const s=await U.get(`/admissions/${t}/ledger`);s?.data?.status&&s?.data?.data?(Gt(s.data.data),Ee(!1),Oe(!0)):N.fire({icon:"error",title:"Ledger Not Found",text:s?.data?.message||"Could not load student fee ledger.",background:"#0f172a",color:"#f8fafc"})}catch(s){console.error("Failed to load student ledger:",s),N.fire({icon:"error",title:"Ledger Error",text:s.response?.data?.message||"Failed to load student fee ledger. Please verify Admission ID.",background:"#0f172a",color:"#f8fafc"})}finally{ht(!1)}}},At=async t=>{if(!t)return;const s=t.studentId||t.student_id,a=t.courseId||t.course_id;let o=R.find(n=>(n.student?.id===s||n.studentId===s)&&(n.course?.id===a||n.courseId===a));if(!o)try{const n=await U.get("/admissions"),c=n?.data?.data||n?.data||[],l=Array.isArray(c)?c.filter(d=>d.student&&d.course):[];ae(l),o=l.find(d=>(d.student?.id===s||d.studentId===s)&&(d.course?.id===a||d.courseId===a))}catch(n){console.error("Error fetching admissions for receipt ledger:",n)}const r=o?.admissionId||o?.id;if(r)O(r);else{try{const n=await U.get(`/students/${s}/admissions`),l=(n?.data?.data||n?.data||[]).find(d=>d.courseId===a||d.course_id===a||d.course?.id===a);if(l&&(l.id||l.admissionId)){O(l.id||l.admissionId);return}}catch(n){console.error("Fallback student admissions error:",n)}N.fire({icon:"warning",title:"Admission Record Not Found",text:"Could not locate an active admission record for this student and course.",background:"#0f172a",color:"#f8fafc"})}},Ns=t=>{if(!t)return;const s=t.student,a=s?.whatsapp||s?.phone;if(!a){N.fire({icon:"warning",title:"No WhatsApp Number",text:"Student does not have a WhatsApp number registered.",background:"#0f172a",color:"#f8fafc"});return}let o=`🏛️ *CODER & ACCOTAX (CNAT)*
`;o+=`📋 *Official Student Fee Ledger Statement*

`,o+=`👤 *Student Name:* ${s.name}
`,o+=`🆔 *Registration #:* ${s.registrationNumber||"N/A"}
`,o+=`📝 *Admission #:* ${t.admission?.admissionNumber} (ID: #${t.admission?.admissionId})
`,o+=`📚 *Course:* ${t.course?.name}
`,o+=`📅 *Admission Date:* ${t.admission?.admissionDate}
`,o+=`💰 *Fee Plan:* ${t.admission?.feeMode} (${t.admission?.isMonthly?"₹"+t.summary?.monthlyRate+"/mo":"₹"+t.summary?.totalCourseFee+" Total"})

`,o+=`📊 *Account Summary:*
`,o+=`• *Total Cumulative Paid:* ₹${t.summary?.totalPaid?.toLocaleString("en-IN")}/-
`,t.admission?.isMonthly?(t.summary?.clearedMonthsText&&(o+=`• *Months Cleared:* ${t.summary.clearedMonthsText} (${t.summary.clearedMonthsCount} Mos)
`),(t.summary?.unpaidMonthsCount||0)>0?(o+=`• *⚠️ Outstanding Due:* ₹${(t.summary?.balanceDue??t.summary?.dueAmount)?.toLocaleString("en-IN")}/- (${t.summary.unpaidMonthsCount} Mos Overdue: ${t.summary.pendingMonthsText||t.summary.nextDueMonth})
`,o+=`• *Next Due Month:* ${t.summary.nextDueMonth}
`):t.summary?.nextDueMonth&&(o+=`• *Next Due Month:* ${t.summary.nextDueMonth} (All current fees cleared)
`)):(o+=`• *Total Course Fee:* ₹${t.summary?.totalCourseFee?.toLocaleString("en-IN")}/-
`,o+=`• *Outstanding Balance Due:* ₹${t.summary?.balanceDue?.toLocaleString("en-IN")}/-
`),o+=`• *Account Status:* ${t.summary?.statusBadge}

`,o+=`🧾 *Transaction History (${t.transactions?.length||0} Payment${(t.transactions?.length||0)>1?"s":""}):*
`,(t.transactions||[]).forEach(l=>{o+=`• ${l.paymentDate||"N/A"}: *${l.receiptNo}* — ₹${l.amountPaid?.toLocaleString("en-IN")}/- (${l.coveragePeriod}) [${l.paymentMode}]
`}),o+=`
💳 *Pay Online via UPI:* codernaccotax@okhdfcbank | 9432456083@upi
`,o+="_For any accounts queries, contact CNAT Accounts Department._";const r=a.replace(/[^0-9]/g,""),c=`https://api.whatsapp.com/send?phone=${r.length===10?`91${r}`:r}&text=${encodeURIComponent(o)}`;window.open(c,"_blank")},ys=t=>{if(!t)return;const s=window.open("","_blank","width=920,height=850");if(!s){N.fire({icon:"warning",title:"Popup Blocked",text:"Please allow pop-ups for this site to print the student ledger statement.",background:"#0f172a",color:"#f8fafc"});return}const a=je||fe,o=_e||ke,r=Te||ve,n=Fe||Pe,c=new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}),l=t.admission?.isMonthly,d=t.summary||{},h=t.student||{},u=t.course||{},p=t.admission||{},v=t.transactions||[],f=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Student Fee Ledger - ${h.name||"Student"} - ${p.admissionNumber||""}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 10.5px;
      color: #1e293b;
      background: #fff;
      line-height: 1.35;
      padding: 8px;
    }
    .ledger-container {
      max-width: 100%;
      margin: 0 auto;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #0f766e;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .header-left img {
      width: 52px;
      height: 52px;
      object-fit: contain;
    }
    .org-title {
      font-size: 17px;
      font-weight: 800;
      color: #0f766e;
      letter-spacing: 0.5px;
      line-height: 1.2;
    }
    .org-subtitle {
      font-size: 8.5px;
      color: #475569;
      font-weight: 500;
    }
    .org-contact {
      font-size: 8px;
      color: #64748b;
      margin-top: 1px;
    }
    .statement-badge {
      text-align: right;
    }
    .badge-title {
      font-size: 13px;
      font-weight: 800;
      color: #1e293b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .badge-meta {
      font-size: 8.5px;
      color: #64748b;
      margin-top: 1px;
    }
    .badge-status {
      display: inline-block;
      margin-top: 3px;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 8.5px;
      font-weight: 700;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
    }
    .badge-status.partial {
      background: #fffbeb;
      color: #92400e;
      border: 1px solid #fde68a;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }
    .info-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 7px 9px;
      background: #f8fafc;
    }
    .info-card-title {
      font-size: 9.5px;
      font-weight: 700;
      color: #0f766e;
      text-transform: uppercase;
      margin-bottom: 5px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 2px;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      margin-bottom: 2.5px;
    }
    .info-label {
      color: #64748b;
    }
    .info-value {
      font-weight: 600;
      color: #1e293b;
      text-align: right;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 10px;
    }
    .kpi-box {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 6px 8px;
      background: #ffffff;
      text-align: center;
    }
    .kpi-label {
      font-size: 8px;
      color: #64748b;
      text-transform: uppercase;
      font-weight: 600;
    }
    .kpi-value {
      font-size: 13px;
      font-weight: 800;
      color: #0f766e;
      margin-top: 1px;
    }
    .kpi-value.due {
      color: #b45309;
    }
    table.txn-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 10px;
      font-size: 9px;
    }
    table.txn-table th {
      background: #0f766e;
      color: #ffffff;
      font-weight: 700;
      padding: 5px 7px;
      text-align: left;
      border: 1px solid #0f766e;
    }
    table.txn-table th.right, table.txn-table td.right {
      text-align: right;
    }
    table.txn-table th.center, table.txn-table td.center {
      text-align: center;
    }
    table.txn-table td {
      padding: 4px 7px;
      border: 1px solid #cbd5e1;
      color: #334155;
    }
    table.txn-table tr:nth-child(even) td {
      background: #f8fafc;
    }
    table.txn-table tfoot td {
      font-weight: 800;
      background: #f1f5f9;
      border-top: 2px solid #0f766e;
      color: #0f766e;
    }
    .clearance-box {
      border: 1px dashed #0f766e;
      border-radius: 6px;
      padding: 6px 8px;
      background: #f0fdfa;
      margin-bottom: 10px;
      font-size: 9px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 10px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      align-items: center;
    }
    .upi-section {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .upi-section img {
      width: 50px;
      height: 50px;
      object-fit: contain;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 2px;
    }
    .upi-text {
      font-size: 8px;
      color: #475569;
    }
    .upi-id {
      font-family: monospace;
      font-weight: 700;
      color: #0f766e;
      font-size: 9px;
    }
    .signature-section {
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      gap: 15px;
      text-align: center;
    }
    .stamp-container img {
      width: 60px;
      height: 60px;
      object-fit: contain;
      opacity: 0.85;
    }
    .sig-line {
      border-top: 1px solid #475569;
      width: 130px;
      padding-top: 3px;
      font-size: 8px;
      font-weight: 700;
      color: #334155;
    }
    .disclaimer {
      font-size: 7.5px;
      color: #94a3b8;
      text-align: center;
      margin-top: 8px;
      font-style: italic;
    }
  </style>
</head>
<body>
  <div class="ledger-container">
    <div class="header">
      <div class="header-left">
        <img src="${a}" alt="CNAT Logo" />
        <div>
          <div class="org-title">CODER &amp; ACCOTAX</div>
          <div class="org-subtitle">Advance Technical Education &amp; Career Training Academy</div>
          <div class="org-contact">Barrackpore, Kolkata - 700120 | Phone: +91 9830371685 | Web: www.cnat.in</div>
        </div>
      </div>
      <div class="statement-badge">
        <div class="badge-title">Student Fee Ledger</div>
        <div class="badge-meta">Statement Date: ${c}</div>
        <div class="badge-meta">Academic Session: 2026–2027</div>
        <div class="badge-status ${!d.isPaidInFull&&!l?"partial":""}">
          ${d.statusBadge||"Account Active"}
        </div>
      </div>
    </div>

    <div class="info-grid">
      <div class="info-card">
        <div class="info-card-title">Student Profile</div>
        <div class="info-row">
          <span class="info-label">Student Name:</span>
          <span class="info-value">${h.name||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Registration No:</span>
          <span class="info-value" style="font-family: monospace;">${h.registrationNumber||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Admission ID / No:</span>
          <span class="info-value" style="font-family: monospace;">#${p.admissionId} (${p.admissionNumber||"N/A"})</span>
        </div>
        <div class="info-row">
          <span class="info-label">Phone / WhatsApp:</span>
          <span class="info-value">${h.whatsapp||h.phone||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Location / City:</span>
          <span class="info-value">${h.city||h.address||"Barrackpore"}</span>
        </div>
      </div>

      <div class="info-card">
        <div class="info-card-title">Academic &amp; Fee Details</div>
        <div class="info-row">
          <span class="info-label">Enrolled Course:</span>
          <span class="info-value">${u.name||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Course Code:</span>
          <span class="info-value" style="font-family: monospace;">${u.code||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Date of Admission:</span>
          <span class="info-value">${p.admissionDate||"N/A"}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Fee Plan:</span>
          <span class="info-value">${p.feeMode||(l?"Monthly":"Lump sum")}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Agreed Fee Rate:</span>
          <span class="info-value" style="color: #0f766e;">₹ ${Number(p.agreedFee||0).toLocaleString("en-IN")}/- ${l?"per month":"total"}</span>
        </div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-box">
        <div class="kpi-label">${l?"Monthly Rate":"Total Course Fee"}</div>
        <div class="kpi-value">₹ ${Number(l?d.monthlyRate||0:d.totalCourseFee||0).toLocaleString("en-IN")}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">Cumulative Paid</div>
        <div class="kpi-value">₹ ${Number(d.totalPaid||0).toLocaleString("en-IN")}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">Balance Due</div>
        <div class="kpi-value ${(d.balanceDue||d.dueAmount||0)>0?"due":""}">
          ₹ ${Number(d.balanceDue??d.dueAmount??0).toLocaleString("en-IN")}
        </div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">${l?"Account Status":"Payment Status"}</div>
        <div class="kpi-value ${d.isPaidInFull||l&&(d.unpaidMonthsCount||0)<=0?"":"due"}">
          ${l?(d.unpaidMonthsCount||0)>0?`${d.unpaidMonthsCount} Mos Overdue`:`${d.clearedMonthsCount||0} Mos Cleared`:d.isPaidInFull?"100% Cleared":"Partial"}
        </div>
      </div>
    </div>

    ${l?`
    <div class="clearance-box">
      <div>
        <strong style="color: #0f766e;">✓ Months Cleared by Received Fees:</strong> 
        <span>${d.clearedMonthsText||"None recorded yet"} (${d.clearedMonthsCount||0} Months)</span>
      </div>
      ${(d.unpaidMonthsCount||0)>0?`
      <div style="font-weight: 700; color: #b45309;">
        ⚠️ Overdue: ${d.pendingMonthsText||d.nextDueMonth} (${d.unpaidMonthsCount} Mos = ₹ ${Number(d.balanceDue??d.dueAmount??0).toLocaleString("en-IN")}/-)
      </div>
      `:d.nextDueMonth?`
      <div style="font-weight: 700; color: #0f766e;">
        ✓ Up to Date (Next Due: ${d.nextDueMonth})
      </div>
      `:""}
    </div>
    `:""}

    <table class="txn-table">
      <thead>
        <tr>
          <th class="center" style="width: 25px;">#</th>
          <th>Payment Date</th>
          <th>Receipt No</th>
          <th>Coverage / Description</th>
          <th>Payment Mode</th>
          <th class="right">Amount Paid (₹)</th>
          <th class="right">Cumulative Total (₹)</th>
          <th>Collected By</th>
        </tr>
      </thead>
      <tbody>
        ${v.length>0?v.map(b=>`
          <tr>
            <td class="center">${b.slNo}</td>
            <td>${b.paymentDate||"N/A"}</td>
            <td style="font-family: monospace; font-weight: 700; color: #0f766e;">${b.receiptNo}</td>
            <td>${b.coveragePeriod}</td>
            <td>${b.paymentMode}</td>
            <td class="right" style="font-weight: 700; color: #047857;">₹ ${Number(b.amountPaid||0).toLocaleString("en-IN")}/-</td>
            <td class="right" style="font-weight: 700; color: #0f766e;">₹ ${Number(b.runningTotal||0).toLocaleString("en-IN")}/-</td>
            <td>${b.collectedBy}</td>
          </tr>
        `).join(""):`
          <tr>
            <td colspan="8" class="center" style="padding: 12px; color: #64748b;">No fee payment transactions recorded for this admission yet.</td>
          </tr>
        `}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="5" class="right">TOTAL PAYMENTS RECEIVED TO DATE:</td>
          <td class="right">₹ ${Number(d.totalPaid||0).toLocaleString("en-IN")}/-</td>
          <td class="right">₹ ${Number(d.totalPaid||0).toLocaleString("en-IN")}/-</td>
          <td></td>
        </tr>
      </tfoot>
    </table>

    <div class="footer-grid">
      <div class="upi-section">
        <img src="${o}" alt="UPI QR" />
        <div class="upi-text">
          <strong>Online Fee Payment via UPI:</strong><br />
          Scan QR code or send payment to UPI ID:<br />
          <span class="upi-id">codernaccotax@okhdfcbank</span> | <span class="upi-id">9432456083@upi</span><br />
          Supports Google Pay, PhonePe, Paytm, BHIM UPI.
        </div>
      </div>

      <div class="signature-section">
        <div class="stamp-container">
          <img src="${r}" alt="Official Stamp" />
        </div>
        <div style="text-align: center; display: flex; flex-direction: column; align-items: center;">
          <div style="height: 36px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 2px;">
            <img src="${n}" alt="Authorized Signature" style="max-height: 34px; width: auto; object-fit: contain;" />
          </div>
          <div class="sig-line">Authorized Signatory</div>
          <div style="font-size: 7.5px; color: #64748b; margin-top: 2px;">Accounts Department, CNAT</div>
        </div>
      </div>
    </div>

    <div class="disclaimer">
      This is a computer-generated official student fee ledger &amp; statement of account issued by Coder &amp; AccoTax (CNAT). For billing discrepancies, please contact accounts@cnat.in.
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  <\/script>
</body>
</html>`;s.document.open(),s.document.write(f),s.document.close()},qe=async()=>{bt(!0);try{const s=(await U.get("/admissions/dues")).data?.data||{summary:{},students:[],enrollments:[]};Zt(s);const a={};(s.students||[]).forEach(o=>{(o.hasMultipleCourses||o.totalDue>0)&&(a[o.studentId]=!0)}),Nt(a)}catch(t){console.error("Error fetching dues list:",t),N.fire({icon:"error",title:"Failed to Load Dues List",text:t.response?.data?.message||"Could not retrieve student dues statement.",background:"#0f172a",color:"#f8fafc"})}finally{bt(!1)}},js=t=>{Nt(s=>({...s,[t]:!s[t]}))},ie=m.useMemo(()=>{if(!P.students)return[];let t=[...P.students];if(C==="DUES_ONLY"?t=t.filter(s=>s.totalDue>0):C==="MULTI_COURSE"?t=t.filter(s=>s.hasMultipleCourses):C==="CLEARED"?t=t.filter(s=>s.totalDue<=0):C==="MONTHLY"?t=t.filter(s=>s.courses.some(a=>a.isMonthly&&a.balanceDue>0)):C==="LUMPSUM"&&(t=t.filter(s=>s.courses.some(a=>!a.isMonthly&&a.balanceDue>0))),W.trim()){const s=W.trim().toLowerCase();t=t.filter(a=>{const o=(a.studentName||"").toLowerCase().includes(s),r=(a.studentRegNo||"").toLowerCase().includes(s),n=(a.studentPhone||"").toLowerCase().includes(s),c=a.courses.some(l=>(l.courseName||"").toLowerCase().includes(s)||(l.courseCode||"").toLowerCase().includes(s));return o||r||n||c})}return t},[P.students,C,W]),he=m.useMemo(()=>{if(!P.enrollments)return[];let t=[...P.enrollments];if(C==="DUES_ONLY"?t=t.filter(s=>s.balanceDue>0):C==="CLEARED"?t=t.filter(s=>s.balanceDue<=0):C==="MONTHLY"?t=t.filter(s=>s.isMonthly):C==="LUMPSUM"&&(t=t.filter(s=>!s.isMonthly)),W.trim()){const s=W.trim().toLowerCase();t=t.filter(a=>(a.studentName||"").toLowerCase().includes(s)||(a.studentRegNo||"").toLowerCase().includes(s)||(a.studentPhone||"").toLowerCase().includes(s)||(a.courseName||"").toLowerCase().includes(s)||(a.courseCode||"").toLowerCase().includes(s))}return t},[P.enrollments,C,W]),vs=t=>{const s=(t.studentPhone||"").replace(/\D/g,"");if(!s){N.fire({icon:"warning",title:"No WhatsApp Number",text:`No phone number recorded for ${t.studentName}.`,background:"#0f172a",color:"#f8fafc"});return}const a=s.length===10?`91${s}`:s;let o=`🔔 *Fee Due Reminder - Coder & AccoTax* 🔔

Dear *${t.studentName}* (${t.studentRegNo||"Student"}),
Greetings from Coder & AccoTax!

This is a friendly reminder regarding your outstanding tuition fees for the current academic session:

`;t.courses.forEach((n,c)=>{o+=`📚 *${c+1}. ${n.courseName}* [${n.feeMode}]
`,n.isMonthly?(o+=`   • Monthly Rate: ₹${Number(n.monthlyRate||0).toLocaleString("en-IN")}/-
`,o+=`   • Status: ${n.status}
`,n.balanceDue>0?o+=`   • Outstanding Due: *₹${Number(n.balanceDue).toLocaleString("en-IN")}/-*
`:o+=`   • Status: Dues Cleared ✓
`):(o+=`   • Course Fee: ₹${Number(n.totalCourseFee||0).toLocaleString("en-IN")}/-
`,o+=`   • Paid to Date: ₹${Number(n.totalPaid||0).toLocaleString("en-IN")}/-
`,n.balanceDue>0?o+=`   • Outstanding Balance: *₹${Number(n.balanceDue).toLocaleString("en-IN")}/-*
`:o+=`   • Status: Paid in Full ✓
`),o+=`
`}),o+=`━━━━━━━━━━━━━━━━━━━━
💰 *TOTAL OUTSTANDING DUE: ₹${Number(t.totalDue).toLocaleString("en-IN")}/-*
━━━━━━━━━━━━━━━━━━━━

📱 *Instant Payment via UPI / QR:*
UPI ID: *codernaccotax@okhdfcbank* | *9432456083@upi*
Pay via Google Pay / PhonePe / Paytm / BHIM

Kindly clear the pending dues at your earliest convenience. If already paid, please ignore or share the transaction screenshot.

For queries: +91 70037 56860
Coder & AccoTax (Barrackpore)`;const r=encodeURIComponent(o);window.open(`https://api.whatsapp.com/send?phone=${a}&text=${r}`,"_blank")},Lt=t=>{const s=(t.studentPhone||"").replace(/\D/g,"");if(!s){N.fire({icon:"warning",title:"No WhatsApp Number",text:`No phone number recorded for ${t.studentName}.`,background:"#0f172a",color:"#f8fafc"});return}const a=s.length===10?`91${s}`:s;let o=`🔔 *Fee Due Reminder - Coder & AccoTax* 🔔

Dear *${t.studentName}* (${t.studentRegNo||"Student"}),
Greetings from Coder & AccoTax!

Course: *${t.courseName}* [${t.feeMode}]
`;t.isMonthly?o+=`Monthly Rate: ₹${Number(t.monthlyRate||0).toLocaleString("en-IN")}/-
Current Status: ${t.status}
Outstanding Due: *₹${Number(t.balanceDue).toLocaleString("en-IN")}/-*

`:o+=`Total Course Fee: ₹${Number(t.totalCourseFee||0).toLocaleString("en-IN")}/-
Paid to Date: ₹${Number(t.totalPaid||0).toLocaleString("en-IN")}/-
Outstanding Balance: *₹${Number(t.balanceDue).toLocaleString("en-IN")}/-*

`,o+=`📱 *Instant Payment via UPI / QR:*
UPI ID: *codernaccotax@okhdfcbank* | *9432456083@upi*

Please clear the dues at your earliest convenience.
Coder & AccoTax (Barrackpore) | +91 70037 56860`;const r=encodeURIComponent(o);window.open(`https://api.whatsapp.com/send?phone=${a}&text=${r}`,"_blank")},Mt=t=>{re(!1);const s=R.find(a=>a.id===t.admissionId||a.admissionId===t.admissionId);s?(xe(s),B(String(t.balanceDue>0?t.balanceDue:t.monthlyRate||"")),se(!0)):(ne(!0),U.get("/admissions").then(a=>{const o=a?.data?.data||a?.data||[],r=Array.isArray(o)?o.filter(c=>c.student):[];ae(r);const n=r.find(c=>c.id===t.admissionId||c.admissionId===t.admissionId);n&&(xe(n),B(String(t.balanceDue>0?t.balanceDue:t.monthlyRate||""))),se(!0)}).catch(a=>console.error(a)).finally(()=>ne(!1)))},It=t=>{re(!1),O(t.admissionId)},ws=()=>{const t=window.open("","_blank");if(!t){N.fire({icon:"warning",title:"Pop-up Blocked",text:"Please allow pop-ups to print the official Dues Statement.",background:"#0f172a",color:"#f8fafc"});return}const s=new Date().toLocaleString("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),a=ie,o=a.reduce((n,c)=>n+Number(c.totalDue||0),0),r=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>CNAT - Outstanding Student Dues Statement</title>
  <style>
    @page { size: A4 portrait; margin: 12mm 15mm; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; line-height: 1.35; }
    .header { text-align: center; border-bottom: 2px solid #0f766e; padding-bottom: 8px; margin-bottom: 12px; }
    .inst-name { font-size: 18px; font-weight: 900; color: #0f766e; letter-spacing: 0.5px; margin: 0; }
    .inst-sub { font-size: 10px; color: #475569; margin: 2px 0 6px; }
    .report-title { font-size: 13px; font-weight: 800; color: #0f172a; text-transform: uppercase; letter-spacing: 1px; margin: 4px 0 2px; }
    .meta-bar { display: flex; justify-content: space-between; font-size: 9px; color: #64748b; margin-top: 4px; }
    
    .kpi-row { display: flex; gap: 8px; margin-bottom: 12px; }
    .kpi-card { flex: 1; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 10px; background: #f8fafc; }
    .kpi-label { font-size: 9px; color: #64748b; text-transform: uppercase; font-weight: bold; }
    .kpi-val { font-size: 14px; font-weight: 900; color: #0f172a; margin-top: 2px; }
    .kpi-val.due { color: #dc2626; }

    table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 10px; }
    th { background: #0f766e; color: #ffffff; font-weight: bold; text-align: left; padding: 6px 8px; border: 1px solid #0f766e; font-size: 9px; text-transform: uppercase; }
    td { padding: 5px 8px; border: 1px solid #cbd5e1; vertical-align: top; }
    tr:nth-child(even) td { background: #f8fafc; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .mono { font-family: monospace; }
    .badge { display: inline-block; padding: 2px 5px; border-radius: 4px; font-size: 8px; font-weight: bold; }
    .badge-monthly { background: #e0f2fe; color: #0369a1; }
    .badge-lumpsum { background: #fef3c7; color: #92400e; }
    .badge-multi { background: #f3e8ff; color: #7e22ce; margin-left: 4px; }
    .due-amount { color: #dc2626; font-weight: bold; }

    .course-subtable { width: 100%; border-collapse: collapse; margin-top: 3px; font-size: 9px; }
    .course-subtable td { border: none; padding: 2px 4px; background: transparent !important; }
    .course-subtable tr:hover td { background: transparent; }

    .footer { margin-top: 20px; display: flex; justify-content: space-between; align-items: flex-end; page-break-inside: avoid; }
    .signature-box { text-align: center; width: 160px; }
    .sig-line { border-top: 1px solid #94a3b8; margin-top: 35px; padding-top: 4px; font-size: 10px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="header">
    <div class="inst-name">CODER &amp; ACCOTAX</div>
    <div class="inst-sub">Computer Training &amp; Academic Coaching Institute • Barasat Road, Barrackpore, Kolkata - 700120 • Ph: +91 70037 56860</div>
    <div class="report-title">Student &amp; Course-wise Outstanding Dues Statement</div>
    <div class="meta-bar">
      <span>Academic Session: 2026–2027</span>
      <span>UPI Payment ID: codernaccotax@okhdfcbank / 9432456083@upi</span>
      <span>Statement As Of: ${s}</span>
    </div>
  </div>

  <div class="kpi-row">
    <div class="kpi-card">
      <div class="kpi-label">Total Outstanding Dues</div>
      <div class="kpi-val due">₹ ${o.toLocaleString("en-IN")}/-</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Students with Pending Dues</div>
      <div class="kpi-val">${a.filter(n=>n.totalDue>0).length} Students</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Multi-Course Students</div>
      <div class="kpi-val">${a.filter(n=>n.hasMultipleCourses).length} Students</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Total Listed Enrollments</div>
      <div class="kpi-val">${a.reduce((n,c)=>n+c.courses.length,0)} Courses</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 24px;" class="center">#</th>
        <th style="width: 140px;">Student Information</th>
        <th>Enrolled Courses &amp; Due Breakdown</th>
        <th style="width: 80px;" class="right">Total Paid (₹)</th>
        <th style="width: 90px;" class="right">Total Due (₹)</th>
      </tr>
    </thead>
    <tbody>
      ${a.map((n,c)=>`
        <tr>
          <td class="center bold">${c+1}</td>
          <td>
            <div class="bold" style="color: #0f172a; font-size: 11px;">${n.studentName}</div>
            <div class="mono" style="color: #64748b; font-size: 9px;">${n.studentRegNo||"—"}</div>
            <div style="color: #0f766e; font-size: 9px;">📞 ${n.studentPhone||"N/A"}</div>
            ${n.hasMultipleCourses?`<span class="badge badge-multi">${n.totalCoursesCount} Courses</span>`:""}
          </td>
          <td>
            <table class="course-subtable">
              ${n.courses.map(l=>`
                <tr style="border-bottom: 1px dashed #e2e8f0;">
                  <td class="bold" style="color: #1e293b;">• ${l.courseName}</td>
                  <td>
                    <span class="badge ${l.isMonthly?"badge-monthly":"badge-lumpsum"}">
                      ${l.isMonthly?"Monthly (₹"+l.monthlyRate+"/mo)":"Lump sum (₹"+(l.totalCourseFee||0)+")"}
                    </span>
                  </td>
                  <td style="color: #475569;">
                    ${l.isMonthly?l.status:"Paid ₹"+l.totalPaid+" of ₹"+(l.totalCourseFee||0)}
                  </td>
                  <td class="right ${l.balanceDue>0?"due-amount":"bold"}" style="width: 70px;">
                    ${l.balanceDue>0?"₹ "+Number(l.balanceDue).toLocaleString("en-IN")+"/-":'<span style="color: #16a34a;">Cleared ✓</span>'}
                  </td>
                </tr>
              `).join("")}
            </table>
          </td>
          <td class="right bold" style="color: #0f766e;">
            ₹ ${Number(n.totalPaid||0).toLocaleString("en-IN")}/-
          </td>
          <td class="right bold ${n.totalDue>0?"due-amount":""}">
            ${n.totalDue>0?"₹ "+Number(n.totalDue).toLocaleString("en-IN")+"/-":'<span style="color: #16a34a;">₹0 (Cleared)</span>'}
          </td>
        </tr>
      `).join("")}
    </tbody>
    <tfoot>
      <tr style="background: #0f172a; color: #ffffff; font-weight: bold; font-size: 11px;">
        <td colspan="4" class="right" style="padding: 8px; border: 1px solid #0f172a; color: white;">
          GRAND TOTAL OUTSTANDING DUES:
        </td>
        <td class="right" style="padding: 8px; border: 1px solid #0f172a; color: #f87171; font-size: 12px;">
          ₹ ${o.toLocaleString("en-IN")}/-
        </td>
      </tr>
    </tfoot>
  </table>

  <div class="footer">
    <div style="font-size: 9px; color: #64748b; max-width: 380px;">
      * Computer generated institutional fee report. All figures are verified from system ledger.<br>
      Students with pending dues can pay via official UPI IDs <strong>codernaccotax@okhdfcbank</strong> or <strong>9432456083@upi</strong>.
    </div>
    <div class="signature-box">
      <div class="sig-line">Accounts Department / Admin</div>
      <div style="font-size: 8px; color: #64748b;">Coder &amp; AccoTax</div>
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 500);
    };
  <\/script>
</body>
</html>`;t.document.open(),t.document.write(r),t.document.close()},Cs=()=>{if(!P.students||P.students.length===0){N.fire({icon:"info",title:"No Data to Export",text:"There is no dues data to export.",background:"#0f172a",color:"#f8fafc"});return}const t=ie.map((n,c)=>({"Sl No":c+1,"Student Name":n.studentName,"Registration No":n.studentRegNo||"—","Phone / WhatsApp":n.studentPhone||"—","Total Courses Enrolled":n.totalCoursesCount,"Total Fees Paid (₹)":n.totalPaid,"Total Due Amount (₹)":n.totalDue,"Enrolled Courses":n.courses.map(l=>`${l.courseName} (${l.feeMode}: Due ₹${l.balanceDue})`).join("; ")})),s=he.map((n,c)=>({"Sl No":c+1,"Student Name":n.studentName,"Registration No":n.studentRegNo||"—",Phone:n.studentPhone||"—","Course Name":n.courseName,"Course Code":n.courseCode||"—","Fee Mode":n.feeMode,"Agreed Fee / Rate (₹)":n.agreedFee,"Total Paid (₹)":n.totalPaid,"Cleared / Status":n.status,"Next Due Month":n.nextDueMonth||"—","Outstanding Due (₹)":n.balanceDue})),a=q.book_new(),o=q.json_to_sheet(t),r=q.json_to_sheet(s);q.book_append_sheet(a,o,"Student Summary Dues"),q.book_append_sheet(a,r,"Course-wise Dues"),As(a,`CNAT_Student_Course_Dues_${new Date().toISOString().split("T")[0]}.xlsx`)},V=t=>{if(!t)return null;const s=(t.feeType||t.fee_type)==="monthly",a=Number(t.amountPaid||t.amount_paid||0),o=Number(t.monthlyFeeAmount||t.monthly_fee_amount||t.course?.course_fees||600),r=Number(t.totalCourseFee||t.course?.course_fees||(s?0:a));let n=Number(t.previousPaid??0),c=Number(t.totalPaidToDate??n+a),l=Array.isArray(t.coveredMonths)?[...t.coveredMonths]:[],d=t.nextDueMonth||null,h=Number(t.balanceDue??(s?0:Math.max(0,r-c))),u=t.isPaidInFull??(s?!0:h<=0),p=Number(t.dueAmount||(s?o:h)),v=t.admissionDate||t.student?.admission_date||null;if(n===0){const w=t.studentId||t.student_id,g=t.courseId||t.course_id,A=t.id;if(w&&g){const X=k.filter(L=>(L.studentId===w||L.student_id===w)&&(L.courseId===g||L.course_id===g)).filter(L=>L.id&&A?L.id<A:!1);X.length>0&&(n=X.reduce((L,de)=>L+Number(de.amountPaid||de.amount_paid||0),0),c=n+a,s||(h=Math.max(0,r-c),p=h,u=h<=0))}}if(s&&l.length===0){const w=o>0?o:600,g=v||t.periodFrom||t.paymentDate||t.createdAt;if(g){const A=new Date(g),T=Math.floor(n/w),X=Math.floor(c/w),L=[];for(let He=T;He<X;He++){const Ye=new Date(A);Ye.setMonth(Ye.getMonth()+He),L.push(Ye.toLocaleDateString("en-IN",{month:"long",year:"numeric"}))}l=L;const de=new Date(A);de.setMonth(de.getMonth()+X),d=de.toLocaleDateString("en-IN",{month:"long",year:"numeric"}),p=w}}let f="N/A";const b=v||t.periodFrom;b&&(f=new Date(b).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}));let D=t.coveragePeriodText||null;if(s&&!D&&l.length>0){const w=l[0],g=l[l.length-1];if(w===g)D=w;else{const A=w.split(" "),T=g.split(" ");D=A[1]&&T[1]&&A[1]===T[1]?`${A[0]} to ${T[0]} ${T[1]}`:`${w} to ${g}`}}else s||(h>0?D="Part Payment":D=n>0?"Final Payment":"Paid in Full");return{isMonthly:s,amountPaid:a,monthlyRate:o,totalCourseFee:r,previousPaid:n,totalPaidToDate:c,balanceDue:h,isPaidInFull:u,coveredMonths:l,coveredMonthsText:l.length>0?l.join(", "):null,coveragePeriodText:D,nextDueMonth:d,dueAmount:p,admissionDateFormatted:f}},be=t=>{if(!t)return"—";const s=V(t);if(s?.coveragePeriodText)return s.coveragePeriodText;if(s?.isMonthly&&s?.coveredMonths&&s.coveredMonths.length>0){const a=s.coveredMonths[0],o=s.coveredMonths[s.coveredMonths.length-1];if(a===o)return a;const r=a.split(" "),n=o.split(" ");return r[1]&&n[1]&&r[1]===n[1]?`${r[0]} to ${n[0]} ${n[1]}`:`${a} to ${o}`}return s?.isMonthly?"—":s?.balanceDue>0?"Part Payment":s?.previousPaid>0?"Final Payment":"Paid in Full"},$t=async t=>{if(!t)return;let s=t.whatsapp||t.studentPhone||t.phone||t.student?.whatsapp||t.student?.phone||"";if(!s&&t.studentId)try{const o=await Ts.getById(t.studentId),r=o?.data||o;s=r?.whatsapp||r?.phone1||r?.phone||""}catch{}let a=(s||"").replace(/\D/g,"");if(a.length<10){const{value:o,isConfirmed:r}=await N.fire({title:"WhatsApp Number",text:`Please enter the 10-digit WhatsApp mobile number for ${t.studentName||"the student"}:`,input:"tel",inputValue:a,inputPlaceholder:"e.g. 9876543210",showCancelButton:!0,confirmButtonText:"Prepare & Open WhatsApp",cancelButtonText:"Cancel",confirmButtonColor:"#16a34a",cancelButtonColor:"#475569",background:"#0f172a",color:"#f8fafc",inputValidator:n=>{const c=(n||"").replace(/\D/g,"");if(c.length!==10&&c.length!==12)return"Please enter a valid 10-digit mobile number"}});if(!r||!o)return;a=o.replace(/\D/g,"")}a.length===10&&(a="91"+a),lt(!0);try{const o=Number(t.amountPaid||t.amount_paid||0),r=t.receiptNo||t.receipt_no||"N/A",n=t.registrationNumber||t.registration_number||t.student?.registration_number||"N/A",c=t.studentName||t.student_name||t.student?.student_name||"Student",l=t.courseName||t.course_name||t.course?.course_name||"Course",d=t.paymentDate||t.payment_date||t.createdAt||t.created_at,h=d?new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"N/A",u=V(t);let p=`📄 *Fee Payment Receipt - Coder & AccoTax* 📄

👤 *Student:* ${c}
🆔 *Registration No:* ${n}
📚 *Course:* ${l}
`;u?.admissionDateFormatted&&u.admissionDateFormatted!=="N/A"&&(p+=`📅 *Admission Date:* ${u.admissionDateFormatted}
`),p+=`💰 *Amount Paid (This Voucher):* ₹${o.toLocaleString("en-IN")}/-
📅 *Payment Date:* ${h}
🧾 *Receipt No:* ${r}
💳 *Payment Mode:* ${t.paymentMode||t.payment_mode||"Cash"}

`,u?.isMonthly?(p+=`📊 *Payment Accounting & Dues Status:*
• *Monthly Fee Rate:* ₹${u.monthlyRate.toLocaleString("en-IN")}/- per month
• *Previous Payments Considered:* ₹${u.previousPaid.toLocaleString("en-IN")}/-
• *Total Cumulative Paid to Date:* ₹${u.totalPaidToDate.toLocaleString("en-IN")}/-
`,u.coveredMonthsText&&(p+=`• *Months Cleared:* ${u.coveredMonthsText} (${u.coveredMonths.length} Months)
`),u.nextDueMonth&&(p+=`• *⚠️ Next Due Month:* ${u.nextDueMonth} (Due: ₹${u.dueAmount.toLocaleString("en-IN")}/-)
`),p+=`
`):(p+=`📊 *Course Fee Accounting & Balance:*
• *Total Agreed Course Fee:* ₹${u.totalCourseFee.toLocaleString("en-IN")}/-
• *Previous Payments Considered:* ₹${u.previousPaid.toLocaleString("en-IN")}/-
• *Paid in this Voucher:* ₹${o.toLocaleString("en-IN")}/-
• *Total Cumulative Paid:* ₹${u.totalPaidToDate.toLocaleString("en-IN")}/-
`,u.balanceDue>0?(p+=`• *⚠️ Outstanding Balance Due:* ₹${u.balanceDue.toLocaleString("en-IN")}/-
`,p+=`• *Payment Classification:* Part Payment

`):u.previousPaid>0?p+=`• *Payment Classification:* Final Payment ✓ (Course Fee Fully Cleared)

`:p+=`• *Payment Classification:* Paid in Full ✓ (No Balance Due)

`),p+=`Thank you for choosing Coder & AccoTax! ✨
For any queries, contact: +91 70037 56860 | www.codernaccotax.co.in`;let v=null,f=null;if(te.current)try{const g={quality:.95,backgroundColor:"#ffffff",pixelRatio:2,skipFonts:!0,fontEmbedCSS:""};f=await Ls(te.current,g);try{v=await Ms(te.current,g)}catch{f&&(v=await(await fetch(f)).blob())}}catch(g){console.warn("Could not capture voucher image:",g)}let b=!1;if(v&&navigator.clipboard&&typeof window.ClipboardItem<"u")try{await navigator.clipboard.write([new window.ClipboardItem({"image/png":v})]),b=!0}catch(g){console.warn("Could not write image to clipboard:",g)}if(f){const g=document.createElement("a"),A=String(r).replace(/[^a-zA-Z0-9_-]/g,"_"),T=String(c).replace(/[^a-zA-Z0-9_-]/g,"_");g.download=`Voucher_${A}_${T}.png`,g.href=f,g.click()}const D=encodeURIComponent(p),w=`https://api.whatsapp.com/send?phone=${a}&text=${D}`;window.open(w,"_blank"),N.fire({icon:"success",title:"Opening WhatsApp...",html:`
          <div class="text-left text-xs space-y-2.5 text-slate-300 p-3.5 bg-slate-800/90 rounded-xl border border-slate-700 mt-2">
            <p class="text-white font-semibold flex items-center gap-1.5">
              <span class="text-base">✅</span> <b>Voucher image downloaded & prepared!</b>
            </p>
            ${b?`
              <div class="text-emerald-300 font-medium bg-emerald-950/50 p-2.5 rounded-lg border border-emerald-800/50 space-y-1">
                <p>📋 <b>Voucher image copied to your clipboard!</b></p>
                <p class="text-slate-300 text-[11px]">
                  Inside WhatsApp, simply press <kbd class="px-1.5 py-0.5 bg-slate-900 border border-slate-600 rounded text-white font-mono font-bold">Ctrl + V</kbd> to paste the voucher directly!
                </p>
              </div>
            `:`
              <p class="text-slate-300">
                📎 Click the attachment icon (📎) in WhatsApp and attach the downloaded voucher image.
              </p>
            `}
            <div class="pt-2 border-t border-slate-700/80 flex items-center justify-between">
              <span class="text-[11px] text-slate-400">If WhatsApp didn't open automatically:</span>
              <a href="${w}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs transition inline-flex items-center gap-1">
                Open WhatsApp
              </a>
            </div>
          </div>
        `,background:"#0f172a",color:"#f8fafc",confirmButtonColor:"#16a34a",confirmButtonText:"Got it!"})}catch(o){console.error("WhatsApp sender error:",o),N.fire({icon:"error",title:"WhatsApp Failed",text:"Could not launch WhatsApp. Please check pop-up settings or download the voucher as JPG.",background:"#0f172a",color:"#f8fafc",confirmButtonColor:"#ef4444"})}finally{lt(!1)}},Ss=async t=>{if(!(!t||!te.current)){ot(!0);try{const s=await Is(te.current,{quality:.95,backgroundColor:"#ffffff",pixelRatio:2,skipFonts:!0,fontEmbedCSS:""}),a=document.createElement("a"),o=(t.receiptNo||t.receipt_no||"receipt").replace(/[^a-zA-Z0-9_-]/g,"_"),r=(t.studentName||t.student_name||"student").replace(/[^a-zA-Z0-9_-]/g,"_");a.download=`Receipt_${o}_${r}.jpg`,a.href=s,a.click()}catch(s){console.error("Error saving receipt image:",s),N.fire({icon:"error",title:"Export Failed",text:"Could not generate image. Please use the Print Official Voucher button.",background:"#0f172a",color:"#f8fafc"})}finally{ot(!1)}}},Tt=async t=>{if(!t)return;const s=Number(t.amountPaid||t.amount_paid||0),a=_e||ke,o=window.open("","_blank","width=850,height=750");if(!o){N.fire({icon:"warning",title:"Popup Blocked",text:"Please allow pop-ups for this site to print the official voucher.",background:"#0f172a",color:"#f8fafc"});return}const r=V(t),n=Dt(s),c=s.toLocaleString("en-IN"),l=t.receiptNo||t.receipt_no||"N/A",d=t.registrationNumber||t.registration_number||t.student?.registration_number||"N/A",h=t.studentName||t.student_name||t.student?.student_name||"N/A",u=t.studentPhone||t.phone||t.student?.whatsapp||t.student?.phone||"N/A",p=t.courseName||t.course_name||t.course?.course_name||"N/A",v=t.paymentMode||t.payment_mode||"Cash";let f="N/A";const b=t.paymentDate||t.payment_date||t.createdAt||t.created_at;b&&(f=new Date(b).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}));const D=be(t),w=new Date().toLocaleString("en-IN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!0}),g=kt(),A=Pt(),T=je||fe,X=Te||ve,L=Fe||Pe;o.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Fee Receipt - ${l} - Coder & AccoTax</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: 'Times New Roman', Times, serif;
            background: white;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: flex-start;
          }
          .receipt-container {
            width: 100%;
            max-width: 100%;
            margin: 0;
            position: relative;
            overflow: visible;
          }
          .receipt {
            position: relative;
            background: white;
            border-radius: 0;
            box-shadow: none;
            margin: 0;
            padding: 10px 20px 20px 20px;
            overflow: visible;
            width: 100%;
          }
          .receipt-content {
            padding: 10px;
            position: relative;
            z-index: 1;
            width: 100%;
          }
          
          .header {
            text-align: center;
            border-bottom: 2px solid #1a3e6f;
            padding-bottom: 10px;
            margin-bottom: 12px;
          }
          .organisation-name {
            font-size: 24px;
            font-weight: bold;
            color: #1a3e6f;
            margin-bottom: 5px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
          }
          .organisation-logo {
            height: 35px;
            width: auto;
            vertical-align: middle;
          }
          .organisation-tagline {
            font-size: 10px;
            color: #4a5568;
            margin-top: 3px;
          }
          .address {
            font-size: 9px;
            color: #4a5568;
            margin-top: 5px;
            line-height: 1.3;
          }
          .contact-row {
            display: flex;
            justify-content: center;
            gap: 15px;
            font-size: 9px;
            color: #4a5568;
            margin-top: 5px;
            flex-wrap: wrap;
          }
          .receipt-title {
            font-size: 14px;
            font-weight: bold;
            color: #2d3748;
            margin-top: 8px;
            background: #f0f4f8;
            display: inline-block;
            padding: 4px 15px;
            border-radius: 20px;
            letter-spacing: 0.5px;
          }
          .info-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
            margin: 12px 0;
            padding: 10px;
            background: #f7fafc;
            border-radius: 6px;
            border: 1px solid #edf2f7;
          }
          .info-item {
            display: flex;
            flex-direction: column;
          }
          .info-label {
            font-size: 9px;
            font-weight: 600;
            color: #4a5568;
            text-transform: uppercase;
            margin-bottom: 3px;
          }
          .info-value {
            font-size: 11px;
            font-weight: bold;
            color: #2d3748;
            word-break: break-word;
          }
          .details-section {
            margin-bottom: 12px;
          }
          .section-title {
            font-size: 11px;
            font-weight: bold;
            color: #1a3e6f;
            border-left: 3px solid #1a3e6f;
            padding-left: 8px;
            margin-bottom: 8px;
          }
          .details-table {
            width: 100%;
            border-collapse: collapse;
          }
          .details-table tr {
            border-bottom: 1px solid #e2e8f0;
          }
          .details-table td {
            padding: 6px;
            font-size: 10px;
          }
          .details-table td:first-child {
            font-weight: 600;
            color: #4a5568;
            width: 35%;
          }
          .details-table td:last-child {
            color: #2d3748;
          }
          .fee-section {
            background: #f0f9ff;
            padding: 10px;
            margin: 12px 0;
            border-radius: 6px;
            border: 1px solid #cbd5e0;
          }
          .fee-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6px;
          }
          .fee-label {
            font-weight: bold;
            font-size: 11px;
            color: #4a5568;
          }
          .fee-amount {
            font-weight: bold;
            font-size: 14px;
            color: #2f855a;
          }
          .amount-words {
            font-size: 9px;
            color: #4a5568;
            margin-top: 6px;
            padding-top: 6px;
            border-top: 1px dashed #cbd5e0;
            font-style: italic;
            font-weight: 600;
          }
          
          .qr-section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 12px 0;
            padding: 10px;
            background: #faf5ff;
            border-radius: 6px;
            border: 1px solid #d8b4fe;
          }
          .qr-info {
            flex: 1;
            padding-right: 10px;
          }
          .qr-title {
            font-size: 10px;
            font-weight: bold;
            color: #6b21a5;
            margin-bottom: 5px;
          }
          .qr-text {
            font-size: 8px;
            color: #4a5568;
            margin-bottom: 3px;
          }
          .upi-id {
            font-size: 9px;
            font-weight: bold;
            color: #1a3e6f;
            background: white;
            padding: 3px 6px;
            border-radius: 4px;
            display: inline-block;
            margin-top: 5px;
            border: 1px solid #e9d5ff;
          }
          .qr-code {
            width: 70px;
            height: 70px;
            object-fit: contain;
          }
          
          .collector-info {
            margin-top: 8px;
            padding: 6px;
            background: #f0fdf4;
            border-radius: 4px;
            font-size: 8px;
            text-align: center;
            border: 1px solid #bbf7d0;
          }
          .collector-label {
            font-weight: bold;
            color: #166534;
          }

          .footer {
            text-align: center;
            border-top: 1px solid #e2e8f0;
            padding-top: 10px;
            margin-top: 10px;
          }
          .signature-area {
            display: flex;
            justify-content: space-between;
            margin: 16px 0 8px;
          }
          .signature-line {
            text-align: center;
            width: 45%;
          }
          .signature-line p:first-child {
            font-size: 8px;
            color: #718096;
            margin-bottom: 6px;
          }
          .signature-line p:last-child {
            font-size: 9px;
            font-weight: 600;
            color: #4a5568;
            border-top: 1px solid #cbd5e0;
            padding-top: 5px;
            display: inline-block;
            min-width: 120px;
          }
          .footer-note {
            font-size: 7px;
            color: #a0aec0;
            margin-top: 6px;
            line-height: 1.3;
          }
          .contact-info {
            margin-top: 8px;
            padding-top: 6px;
            border-top: 1px solid #e2e8f0;
          }
          .contact-info p {
            font-size: 8px;
            color: #4a5568;
            margin-top: 3px;
          }
          .thankyou {
            font-size: 9px;
            font-weight: bold;
            color: #1a3e6f;
            margin-top: 6px;
          }
          
          .watermark-container {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            pointer-events: none;
            z-index: 10;
            opacity: 0.08;
          }
          .watermark-image {
            width: 50%;
            height: auto;
            transform: rotate(-25deg);
          }

          .stamp-container {
            position: absolute;
            top: 55%;
            right: 12%;
            transform: translateY(-50%) rotate(-15deg);
            z-index: 20;
            pointer-events: none;
          }

          .paid-stamp-image {
            width: 120px;
            height: auto;
            opacity: 0.6;
          }
          
          @media print {
            body {
              margin: 0;
              padding: 0;
            }
            .receipt-container {
              margin: 0;
              padding: 0;
              width: 100%;
            }
            .receipt {
              padding: 0;
              margin: 0;
              width: 100%;
            }
            .stamp-container {
              opacity: 0.7 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .paid-stamp-image {
              opacity: 0.7 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .qr-section {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            @page {
              size: A4;
              margin: 0.8cm;
            }
          }
        </style>
      </head>
      <body>
        <div class="receipt-container">
          <div class="receipt">
            <div class="watermark-container">
              <img src="${T}" alt="Watermark" class="watermark-image" />
            </div>
            
            <div class="stamp-container">
              <img src="${X}" alt="Paid Stamp" class="paid-stamp-image" />
            </div>
            
            <div class="receipt-content">
              <div class="header">
                <div class="organisation-name">
                  <img src="${T}" alt="Coder & AccoTax Logo" class="organisation-logo" />
                  <span>CODER & ACCOTAX</span>
                </div>
                <div class="organisation-tagline">Quality Education | Professional Training | Tax Solutions</div>
                <div class="address">
                  25(10/A) Shibtala Road, PO-N C Pukur, Barrackpore, Kolkata-700122
                </div>
                <div class="contact-row">
                  <span>📞 +91 70037 56860</span>
                  <span>✉️ info@codernaccotax.co.in</span>
                </div>
                <div>
                  <span class="receipt-title">Fee Payment Receipt</span>
                </div>
              </div>
              
              <div class="info-grid">
                <div class="info-item">
                  <div class="info-label">Registration No.</div>
                  <div class="info-value">${d}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">Receipt No.</div>
                  <div class="info-value">${l}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">Payment Date</div>
                  <div class="info-value">${f}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">Payment Mode</div>
                  <div class="info-value">${v}</div>
                </div>
              </div>

              <div class="details-section">
                <div class="section-title">Student & Course Details</div>
                <table class="details-table">
                  <tr>
                    <td>Student Name</td>
                    <td>${h}</td>
                  </tr>
                  <tr>
                    <td>Phone Number</td>
                    <td>${u}</td>
                  </tr>
                  <tr>
                    <td>Course Enrolled</td>
                    <td>${p}</td>
                  </tr>
                  ${r?.admissionDateFormatted&&r.admissionDateFormatted!=="N/A"?`
                  <tr>
                    <td>Admission Date</td>
                    <td><b>${r.admissionDateFormatted}</b></td>
                  </tr>
                  `:""}
                  ${D&&D!=="—"?`
                  <tr>
                    <td>${r?.isMonthly?"Coverage Period":"Payment Classification"}</td>
                    <td><b>${D}</b></td>
                  </tr>
                  `:""}
                </table>
              </div>

              <div class="fee-section">
                <div class="fee-row">
                  <span class="fee-label">${r?.isMonthly?"Monthly Fee Rate":"Total Course Fee (Lump sum Plan)"}</span>
                  <span class="fee-amount">₹ ${r?.isMonthly?c:r?.totalCourseFee?.toLocaleString("en-IN")||c}/-</span>
                </div>
                <div class="fee-row">
                  <span class="fee-label">Payment Status</span>
                  ${r?.isMonthly?'<span style="color: #2f855a; font-weight: bold;">✓ Monthly Fee Paid</span>':r?.balanceDue>0?`<span style="color: #c05621; font-weight: bold;">⚠️ Part Payment (Due: ₹ ${r?.balanceDue?.toLocaleString("en-IN")}/-)</span>`:r?.previousPaid>0?'<span style="color: #2f855a; font-weight: bold;">✓ Final Payment (Paid in Full)</span>':'<span style="color: #2f855a; font-weight: bold;">✓ Paid in Full</span>'}
                </div>

                ${r?.isMonthly?`
                <div style="margin-top: 8px; padding-top: 6px; border-top: 1px dashed #cbd5e0; font-size: 8px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Monthly Fee Rate:</span>
                    <span style="font-weight: bold; color: #2d3748;">₹ ${r.monthlyRate.toLocaleString("en-IN")}/- per month</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Previous Payments Considered:</span>
                    <span style="font-weight: bold; color: #2d3748;">₹ ${r.previousPaid.toLocaleString("en-IN")}/-</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Total Cumulative Paid to Date:</span>
                    <span style="font-weight: bold; color: #1a3e6f;">₹ ${r.totalPaidToDate.toLocaleString("en-IN")}/-</span>
                  </div>
                  ${r.coveredMonthsText?`
                  <div style="display: flex; justify-content: space-between; margin-bottom: 3px; background: #ecfdf5; padding: 2px 4px; border-radius: 3px; border: 1px solid #a7f3d0;">
                    <span style="color: #065f46; font-weight: bold;">Months Cleared by this Voucher:</span>
                    <span style="font-weight: bold; color: #047857;">${r.coveredMonthsText} (${r.coveredMonths.length} Months)</span>
                  </div>
                  `:""}
                  ${r.nextDueMonth?`
                  <div style="display: flex; justify-content: space-between; margin-top: 3px; background: #fffbeb; padding: 3px 4px; border-radius: 3px; border: 1px solid #fde68a;">
                    <span style="color: #92400e; font-weight: bold;">⚠️ Next Due Month:</span>
                    <span style="font-weight: 800; color: #b45309;">${r.nextDueMonth} (Due: ₹ ${r.dueAmount.toLocaleString("en-IN")}/-)</span>
                  </div>
                  `:""}
                </div>
                `:`
                <div style="margin-top: 8px; padding-top: 6px; border-top: 1px dashed #cbd5e0; font-size: 8px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Total Agreed Course Fee:</span>
                    <span style="font-weight: bold; color: #2d3748;">₹ ${r?.totalCourseFee?.toLocaleString("en-IN")}/-</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Previous Payments Considered:</span>
                    <span style="font-weight: bold; color: #2d3748;">₹ ${r?.previousPaid?.toLocaleString("en-IN")}/-</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                    <span style="color: #4a5568;">Current Payment (This Voucher):</span>
                    <span style="font-weight: bold; color: #15803d;">₹ ${c}/-</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 2px; padding-top: 2px; border-top: 1px solid #e2e8f0;">
                    <span style="color: #2d3748; font-weight: bold;">Total Cumulative Paid:</span>
                    <span style="font-weight: bold; color: #1a3e6f;">₹ ${r?.totalPaidToDate?.toLocaleString("en-IN")}/-</span>
                  </div>
                  ${r?.balanceDue>0?`
                  <div style="display: flex; justify-content: space-between; margin-top: 3px; background: #fffbeb; padding: 3px 4px; border-radius: 3px; border: 1px solid #fde68a;">
                    <span style="color: #92400e; font-weight: bold;">⚠️ Remaining Balance Due:</span>
                    <span style="font-weight: 800; color: #b45309;">₹ ${r?.balanceDue?.toLocaleString("en-IN")}/-</span>
                  </div>
                  `:`
                  <div style="display: flex; justify-content: space-between; margin-top: 3px; background: #ecfdf5; padding: 3px 4px; border-radius: 3px; border: 1px solid #a7f3d0;">
                    <span style="color: #065f46; font-weight: bold;">✓ Fee Clearance Status:</span>
                    <span style="font-weight: bold; color: #047857;">100% Cleared (₹0 Balance Due)</span>
                  </div>
                  `}
                </div>
                `}

                <div class="amount-words">
                  Amount in words: Rupees ${n}
                </div>
              </div>

              <div class="qr-section">
                <div class="qr-info">
                  <div class="qr-title">📱 Pay Online via UPI</div>
                  <div class="qr-text">Scan official QR to pay installments or verify</div>
                  <div class="qr-text">Any UPI App (Google Pay, PhonePe, Paytm)</div>
                  <div class="upi-id">UPI ID: codernaccotax@okhdfcbank / 9432456083@upi</div>
                </div>
                <div class="qr-code" style="width: 78px; height: 96px; display: flex; align-items: center; justify-content: center;">
                  <img src="${a}" alt="CNAT Payment QR Code" style="width: 100%; height: 100%; object-fit: contain; border-radius: 4px; border: 1px solid #e9d5ff;" />
                </div>
              </div>

              <div class="collector-info">
                <span class="collector-label">💰 Collected By:</span> ${g}
                <span style="color: #6b7280; margin: 0 4px;">|</span> 
                <span class="collector-label">📋 Designation:</span> ${A}
                <br/>
                <span style="font-size: 7px; color: #9ca3af;">📅 Printed on: ${w}</span>
              </div>

              <div class="footer">
                <div class="signature-area">
                  <div class="signature-line">
                    <p>Student's Signature</p>
                    <p>(Student)</p>
                  </div>
                  <div class="signature-line" style="display: flex; flex-direction: column; align-items: center;">
                    <div style="height: 36px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 2px;">
                      <img src="${L}" alt="Authorized Signature" style="max-height: 34px; width: auto; object-fit: contain;" />
                    </div>
                    <p>Authorized Signatory</p>
                    <p>(Coder &amp; AccoTax)</p>
                  </div>
                </div>
                <div class="footer-note">
                  This is a computer generated receipt - Valid without signature
                </div>
                <div class="contact-info">
                  <p>📞 For any query: <strong>7003756860</strong></p>
                  <p>🌐 Visit us: <strong style="color: #1a3e6f;">www.codernaccotax.co.in</strong></p>
                </div>
                <div class="thankyou">
                  ✨ Thank you for choosing Coder & AccoTax! ✨
                </div>
              </div>
            </div>
          </div>
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            }, 500);
          };
        <\/script>
      </body>
    </html>
  `),o.document.close()},Ds=t=>{const s=t.toLowerCase();return s==="cash"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":s==="upi"||s.includes("online")?"bg-sky-500/15 text-sky-400 border-sky-500/30":s.includes("bank")||s.includes("neft")?"bg-purple-500/15 text-purple-400 border-purple-500/30":s.includes("cheque")?"bg-amber-500/15 text-amber-400 border-amber-500/30":"bg-indigo-500/15 text-indigo-400 border-indigo-500/30"};return e.jsxs("div",{className:"min-h-screen bg-[#030712] text-slate-100 p-4 sm:p-6 lg:p-8",children:[e.jsx("div",{className:"fixed w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[160px] -top-32 -left-20 pointer-events-none"}),e.jsx("div",{className:"fixed w-[500px] h-[500px] bg-sky-600/10 rounded-full blur-[150px] top-1/2 -right-20 pointer-events-none"}),e.jsxs("div",{className:"max-w-7xl mx-auto space-y-6 relative z-10",children:[e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs text-slate-400 mb-1.5",children:[e.jsx(Ft,{to:"/dashboard",className:"hover:text-white transition",children:"Dashboard"}),e.jsx("span",{children:"/"}),e.jsx("span",{className:"text-slate-400",children:"Finance & Accounts"}),e.jsx("span",{children:"/"}),e.jsx("span",{className:"text-emerald-400 font-semibold",children:"Fees Management"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 shrink-0",children:e.jsx(Qe,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2",children:"Fees & Collections Desk"}),e.jsx("p",{className:"text-slate-400 text-xs sm:text-sm mt-0.5",children:"Record tuition payments, generate branded vouchers, query student fee ledgers, and audit collections."})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 w-full xl:w-auto",children:[e.jsxs("button",{type:"button",onClick:hs,className:"flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 cursor-pointer hover:scale-[1.02] active:scale-[0.98]",title:"Record a fresh fee receipt for an already admitted student",children:[e.jsx(_t,{className:"w-4 h-4 stroke-[2.5]"}),e.jsx("span",{children:"Record Fee Payment"})]}),e.jsxs("button",{type:"button",onClick:()=>{Ee(!0),Ue(""),R.length===0&&(ne(!0),U.get("/admissions").then(t=>{const s=t?.data?.data||t?.data||[];ae(Array.isArray(s)?s.filter(a=>a.student):[])}).catch(t=>console.error("Error loading admissions:",t)).finally(()=>ne(!1)))},className:"flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98]",title:"View & Print Student Fee Ledger by Admission ID",children:[e.jsx(Z,{className:"w-4 h-4 stroke-[2]"}),e.jsx("span",{children:"Student Ledger"})]}),e.jsxs("button",{type:"button",onClick:()=>{re(!0),qe()},className:"flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 cursor-pointer hover:scale-[1.02] active:scale-[0.98]",title:"Audit Student & Course-wise Outstanding Dues (Handles multi-course students)",children:[e.jsx(z,{className:"w-4 h-4 stroke-[2.5]"}),e.jsx("span",{children:"Outstanding Due List"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 border-l border-slate-800 pl-2",children:[e.jsx(Ft,{to:"/students/student-admission",className:"px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 transition flex items-center gap-1 shadow-sm",title:"Register and admit a new student",children:e.jsx("span",{children:"+ Admission"})}),e.jsx("button",{onClick:us,className:"p-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-emerald-400 border border-slate-700/80 transition flex items-center gap-1 cursor-pointer",title:"Export filtered records to Excel",children:e.jsx(Rt,{className:"w-4 h-4"})}),e.jsx("button",{onClick:ps,className:"p-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-sky-400 border border-slate-700/80 transition flex items-center gap-1 cursor-pointer",title:"Print Current Table View",children:e.jsx(ge,{className:"w-4 h-4"})}),e.jsx("button",{onClick:pe,disabled:Ie,className:"p-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700/80 transition flex items-center gap-1 cursor-pointer disabled:opacity-50",title:"Refresh Receipts",children:e.jsx(ee,{className:`w-4 h-4 ${Ie?"animate-spin text-sky-400":""}`})})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-3.5",children:[e.jsxs("div",{onClick:()=>{$("ALL"),M("ALL"),I("ALL")},className:`rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition cursor-pointer relative overflow-hidden group ${y==="ALL"&&Q==="ALL"&&G==="ALL"?"bg-slate-900/90 border-2 border-emerald-500/60 shadow-lg shadow-emerald-500/10":"bg-slate-900/60 border border-slate-800/80 hover:border-slate-700"}`,children:[e.jsx("div",{className:"absolute -right-2 -bottom-2 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition"}),e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400",children:"Total Collections"}),e.jsx("div",{className:"w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm",children:"₹"})]}),e.jsxs("div",{className:"text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight",children:["₹",S.totalAmount.toLocaleString()]}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-1 flex items-center justify-between",children:[e.jsxs("span",{children:["Across ",e.jsx("strong",{className:"text-white",children:S.totalCount})," receipts"]}),e.jsx("span",{className:"text-[10px] text-emerald-400 font-semibold opacity-0 group-hover:opacity-100 transition",children:"View All →"})]})]}),e.jsxs("div",{onClick:()=>{$("CASH"),M("ALL"),I("ALL")},className:`rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition cursor-pointer relative overflow-hidden group ${y==="CASH"?"bg-slate-900/90 border-2 border-emerald-500/60 shadow-lg shadow-emerald-500/10":"bg-slate-900/60 border border-slate-800/80 hover:border-slate-700"}`,children:[e.jsx("div",{className:"absolute -right-2 -bottom-2 w-20 h-20 bg-emerald-600/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition"}),e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400",children:"Cash Collections"}),e.jsx("div",{className:"w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center",children:e.jsx(Ge,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"text-2xl sm:text-3xl font-black text-white tracking-tight",children:["₹",S.cashAmount.toLocaleString()]}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-1 flex items-center justify-between",children:[e.jsxs("span",{children:[S.cashCount," cash payments"]}),e.jsx("span",{className:"text-[10px] text-emerald-400 font-semibold opacity-0 group-hover:opacity-100 transition",children:"Filter Cash →"})]})]}),e.jsxs("div",{onClick:()=>{$("UPI"),M("ALL"),I("ALL")},className:`rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition cursor-pointer relative overflow-hidden group ${y==="UPI"?"bg-slate-900/90 border-2 border-sky-500/60 shadow-lg shadow-sky-500/10":"bg-slate-900/60 border border-slate-800/80 hover:border-slate-700"}`,children:[e.jsx("div",{className:"absolute -right-2 -bottom-2 w-20 h-20 bg-sky-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition"}),e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400",children:"UPI / QR Digital"}),e.jsx("div",{className:"w-8 h-8 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center",children:e.jsx(Je,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"text-2xl sm:text-3xl font-black text-sky-400 tracking-tight",children:["₹",S.upiAmount.toLocaleString()]}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-1 flex items-center justify-between",children:[e.jsxs("span",{children:[S.upiCount," digital payments"]}),e.jsx("span",{className:"text-[10px] text-sky-400 font-semibold opacity-0 group-hover:opacity-100 transition",children:"Filter UPI →"})]})]}),e.jsxs("div",{className:`rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition relative overflow-hidden ${y==="MONTHLY"||y==="NON_MONTHLY"?"bg-slate-900/90 border-2 border-purple-500/60 shadow-lg shadow-purple-500/10":"bg-slate-900/60 border border-slate-800/80"}`,children:[e.jsx("div",{className:"absolute -right-2 -bottom-2 w-20 h-20 bg-purple-500/10 rounded-full blur-xl pointer-events-none"}),e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400",children:"Plan Collections"}),e.jsx("div",{className:"w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center",children:e.jsx(we,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>{$("MONTHLY"),M("ALL"),I("ALL")},className:`w-full flex items-center justify-between text-xs p-1.5 rounded-lg transition cursor-pointer ${y==="MONTHLY"?"bg-purple-500/30 text-white font-bold border border-purple-500/40":"hover:bg-slate-800/60 text-slate-300"}`,children:[e.jsxs("span",{className:"text-slate-400",children:["Monthly (",S.monthlyCount,"):"]}),e.jsxs("span",{className:"text-emerald-300 font-bold font-mono",children:["₹",S.monthlyTotal.toLocaleString()]})]}),e.jsxs("button",{type:"button",onClick:()=>{$("NON_MONTHLY"),M("ALL"),I("ALL")},className:`w-full flex items-center justify-between text-xs p-1.5 rounded-lg transition cursor-pointer ${y==="NON_MONTHLY"?"bg-amber-500/30 text-white font-bold border border-amber-500/40":"hover:bg-slate-800/60 text-slate-300"}`,children:[e.jsxs("span",{className:"text-slate-400",children:["Course Fee (",S.lumpSumCount,"):"]}),e.jsxs("span",{className:"text-amber-300 font-bold font-mono",children:["₹",S.lumpSumTotal.toLocaleString()]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-xl space-y-3.5",children:[e.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar",children:[e.jsxs("button",{type:"button",onClick:()=>{$("ALL"),M("ALL"),I("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="ALL"&&Q==="ALL"&&G==="ALL"?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx("span",{children:"All Receipts"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:k.length})]}),e.jsxs("button",{type:"button",onClick:()=>{$("MONTHLY"),I("ALL"),M("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="MONTHLY"?"bg-purple-500 text-white shadow-md shadow-purple-500/20":"bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx("span",{children:"Monthly Plans"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:S.monthlyCount})]}),e.jsxs("button",{type:"button",onClick:()=>{$("NON_MONTHLY"),I("ALL"),M("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="NON_MONTHLY"?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx("span",{children:"Course Fee (Lump sum)"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:S.lumpSumCount})]}),e.jsxs("button",{type:"button",onClick:()=>{$("CASH"),M("ALL"),I("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="CASH"?"bg-emerald-600 text-white shadow-md shadow-emerald-600/20":"bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx(Ge,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Cash Desk"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:S.cashCount})]}),e.jsxs("button",{type:"button",onClick:()=>{$("UPI"),M("ALL"),I("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="UPI"?"bg-sky-500 text-white shadow-md shadow-sky-500/20":"bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx(Je,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"UPI / QR"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:S.upiCount})]}),S.todayCount>0&&e.jsxs("button",{type:"button",onClick:()=>{$("TODAY"),M("ALL"),I("ALL")},className:`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${y==="TODAY"?"bg-teal-500 text-white shadow-md shadow-teal-500/20":"bg-slate-950/80 text-teal-400 hover:text-white hover:bg-slate-800 border border-teal-500/30"}`,children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-teal-400 animate-pulse"}),e.jsx("span",{children:"Today's Receipts"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 bg-black/20 rounded-full font-mono",children:S.todayCount})]}),e.jsxs("button",{type:"button",onClick:()=>{re(!0),qe()},className:"ml-auto px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap bg-gradient-to-r from-amber-500/20 to-rose-500/20 text-amber-300 hover:from-amber-500/30 hover:to-rose-500/30 border border-amber-500/40 shadow-sm",title:"Open Student & Course-wise Due List Desk",children:[e.jsx(z,{className:"w-3.5 h-3.5 text-amber-400"}),e.jsx("span",{children:"Outstanding Due Desk"})]})]}),e.jsxs("div",{className:"flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-1",children:[e.jsxs("div",{className:"relative flex-1",children:[e.jsx(Ce,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"}),e.jsx("input",{type:"text",placeholder:"Search by student name, registration #, receipt # (e.g. REC-10004), phone, or course...",value:E,onChange:t=>ce(t.target.value),className:"w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-9 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"}),E&&e.jsx("button",{type:"button",onClick:()=>ce(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer",children:e.jsx(H,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsx("div",{className:"flex items-center gap-1 text-xs",children:e.jsxs("select",{value:Q,onChange:t=>M(t.target.value),className:"bg-slate-950 border border-slate-700 text-slate-200 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer",title:"Filter by payment mode",children:[e.jsx("option",{value:"ALL",children:"All Modes"}),e.jsx("option",{value:"Cash",children:"Cash Only"}),e.jsx("option",{value:"UPI",children:"UPI / Online"}),e.jsx("option",{value:"Bank Transfer",children:"Bank Transfer"}),e.jsx("option",{value:"Cheque",children:"Cheque"}),e.jsx("option",{value:"Card",children:"Card"})]})}),e.jsx("div",{className:"flex items-center gap-1 text-xs",children:e.jsxs("select",{value:G,onChange:t=>I(t.target.value),className:"bg-slate-950 border border-slate-700 text-slate-200 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer",title:"Filter by fee plan type",children:[e.jsx("option",{value:"ALL",children:"All Plan Types"}),e.jsx("option",{value:"monthly",children:"Monthly Plans"}),e.jsx("option",{value:"non_monthly",children:"Course Fees (Lump sum)"})]})}),e.jsx("div",{className:"flex items-center gap-1 text-xs",children:e.jsxs("select",{value:`${$e}_${ye}`,onChange:t=>{const[s,a]=t.target.value.split("_");Et(s),Ut(a)},className:"bg-slate-950 border border-slate-700 text-slate-200 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer font-medium",title:"Sort order",children:[e.jsx("option",{value:"date_desc",children:"Date: Newest First"}),e.jsx("option",{value:"date_asc",children:"Date: Oldest First"}),e.jsx("option",{value:"amount_desc",children:"Amount: Highest First"}),e.jsx("option",{value:"amount_asc",children:"Amount: Lowest First"})]})})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{children:["Showing ",e.jsx("strong",{className:"text-white",children:K.length})," of ",e.jsx("strong",{className:"text-slate-300",children:k.length})," receipts"]}),e.jsx("span",{className:"text-slate-600",children:"•"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:["Filtered Total: ₹",ms.toLocaleString(),"/-"]})]}),(E||Q!=="ALL"||G!=="ALL"||y!=="ALL")&&e.jsx("button",{type:"button",onClick:()=>{ce(""),M("ALL"),I("ALL"),$("ALL")},className:"text-xs text-emerald-400 hover:underline font-semibold cursor-pointer",children:"Reset All Filters"})]})]}),e.jsx("div",{className:"bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden",children:e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-950/80 text-slate-400 text-[11px] font-bold uppercase tracking-wider",children:[e.jsx("th",{className:"p-3.5",children:"Receipt #"}),e.jsx("th",{className:"p-3.5",children:"Payment Date"}),e.jsx("th",{className:"p-3.5",children:"Student & Contact"}),e.jsx("th",{className:"p-3.5",children:"Course Program"}),e.jsx("th",{className:"p-3.5",children:"Mode"}),e.jsx("th",{className:"p-3.5",children:"Coverage / Status"}),e.jsx("th",{className:"p-3.5 text-right",children:"Amount Paid"}),e.jsx("th",{className:"p-3.5 text-center",children:"Quick Actions"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60",children:Ie?e.jsx("tr",{children:e.jsx("td",{colSpan:8,className:"text-center py-16 text-slate-400",children:e.jsxs("div",{className:"flex flex-col items-center justify-center gap-3",children:[e.jsx("div",{className:"animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent"}),e.jsx("span",{className:"text-xs",children:"Loading fee receipts..."})]})})}):K.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:8,className:"text-center py-16 text-slate-400",children:e.jsxs("div",{className:"flex flex-col items-center justify-center gap-2",children:[e.jsx(Qe,{className:"w-10 h-10 text-slate-600 stroke-[1.5]"}),e.jsx("p",{className:"text-sm font-semibold text-slate-300",children:"No payment receipts found"}),e.jsx("p",{className:"text-xs text-slate-500 max-w-sm",children:E?`No records match your search "${E}".`:"No student fee payments have been recorded for the selected filter."})]})})}):K.map(t=>{const s=t.receiptNo||t.receipt_no,a=t.studentName||t.student_name||t.student?.student_name||"Student",o=t.registrationNumber||t.registration_number||t.student?.registration_number,r=t.studentPhone||t.phone||t.student?.whatsapp||t.student?.phone,n=t.courseName||t.course_name||t.course?.course_name||"Course",c=t.paymentMode||t.payment_mode||"Cash",l=(t.feeType||t.fee_type||"").toLowerCase(),d=Number(t.amountPaid||t.amount_paid||0),h=t.paymentDate||t.payment_date||t.createdAt||t.created_at,u=h?new Date(h).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"N/A";return e.jsxs("tr",{className:"hover:bg-slate-800/40 transition group",children:[e.jsx("td",{className:"p-3.5 font-mono text-xs font-bold text-sky-400 whitespace-nowrap",children:e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"bg-sky-950/60 border border-sky-800/60 px-2 py-0.5 rounded-lg",children:s}),e.jsx("button",{onClick:()=>xs(s),className:"opacity-0 group-hover:opacity-100 transition text-slate-500 hover:text-white p-0.5 rounded cursor-pointer",title:"Copy Receipt #",children:e.jsx(Es,{className:"w-3 h-3"})}),zt===s&&e.jsx("span",{className:"text-[10px] text-emerald-400 font-sans font-normal",children:"Copied!"})]})}),e.jsx("td",{className:"p-3.5 text-slate-300 whitespace-nowrap text-xs",children:u}),e.jsx("td",{className:"p-3.5 min-w-[200px]",children:e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-700 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 font-mono shadow-sm",children:a.substring(0,2).toUpperCase()}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"font-semibold text-white truncate text-xs sm:text-sm flex items-center gap-1.5",children:e.jsx("span",{children:a})}),e.jsxs("div",{className:"flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-0.5",children:[o&&e.jsx("span",{className:"text-slate-300",children:o}),r&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-slate-600",children:"•"}),e.jsxs("a",{href:`https://api.whatsapp.com/send?phone=91${r.replace(/\D/g,"")}`,target:"_blank",rel:"noreferrer",className:"text-emerald-400 hover:underline flex items-center gap-0.5",title:"Open WhatsApp Chat",children:[e.jsx(Y,{className:"w-2.5 h-2.5"}),e.jsx("span",{children:r})]})]})]})]})]})}),e.jsxs("td",{className:"p-3.5 min-w-[180px]",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200 truncate",children:n}),e.jsx("span",{className:`inline-block mt-0.5 px-2 py-0.2 rounded text-[9px] font-semibold ${l==="monthly"?"bg-purple-500/15 text-purple-300 border border-purple-500/30":"bg-amber-500/15 text-amber-300 border border-amber-500/30"}`,children:l==="monthly"?"Monthly Plan":"Course Fee Plan"})]}),e.jsx("td",{className:"p-3.5 whitespace-nowrap",children:e.jsxs("span",{className:`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex items-center gap-1 w-fit ${Ds(c)}`,children:[c.toLowerCase()==="cash"?e.jsx(Ge,{className:"w-3 h-3"}):e.jsx(Je,{className:"w-3 h-3"}),e.jsx("span",{children:c})]})}),e.jsx("td",{className:"p-3.5 text-[11px] text-slate-300 whitespace-nowrap",children:(()=>{const p=be(t);return p==="Part Payment"?e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30",children:"Part Payment"}):p==="Final Payment"?e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/30",children:"Final Payment"}):p==="Paid in Full"?e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",children:"Paid in Full"}):p!=="—"?e.jsx("span",{className:"font-semibold text-slate-200",children:p}):e.jsx("span",{className:"text-slate-600",children:"—"})})()}),e.jsx("td",{className:"p-3.5 text-right whitespace-nowrap",children:e.jsxs("span",{className:"font-extrabold text-emerald-400 text-sm sm:text-base font-mono",children:["₹",d.toLocaleString()]})}),e.jsx("td",{className:"p-3.5 text-center whitespace-nowrap",children:e.jsxs("div",{className:"flex items-center justify-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>me(t),className:"px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 transition cursor-pointer flex items-center gap-1",title:"View Official Receipt Voucher",children:[e.jsx(we,{className:"w-3.5 h-3.5 text-sky-400"}),e.jsx("span",{children:"Voucher"})]}),e.jsx("button",{type:"button",onClick:()=>Be(t),className:"p-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition cursor-pointer",title:"Edit Fee Payment Receipt (Amount, Date, Mode, Period)",children:e.jsx(Ke,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>Tt(t),className:"p-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition cursor-pointer",title:"Direct Print Official Voucher",children:e.jsx(ge,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>$t(t),className:"p-1.5 rounded-lg text-xs font-semibold bg-emerald-600/15 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition cursor-pointer",title:"Share Fee Voucher via WhatsApp",children:e.jsx(Y,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>At(t),className:"p-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 transition cursor-pointer",title:"View & Print Full Student Ledger (Account Statement)",children:e.jsx(Z,{className:"w-3.5 h-3.5"})})]})})]},t.id||s)})})]})})})]}),e.jsx(De,{children:Ht&&e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto",children:e.jsxs(Ne.div,{initial:{scale:.95,opacity:0,y:10},animate:{scale:1,opacity:1,y:0},exit:{scale:.95,opacity:0,y:10},className:"w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-5 sm:p-6 space-y-4 my-auto max-h-[95vh] flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30",children:e.jsx(Xe,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-white text-base sm:text-lg flex items-center gap-2",children:"Record Fresh Fee Payment"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Collect tuition installment for an already admitted student"})]})]}),e.jsx("button",{type:"button",onClick:()=>se(!1),className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:e.jsx(H,{className:"w-5 h-5"})})]}),e.jsxs("form",{onSubmit:gs,className:"space-y-4 overflow-y-auto pr-1",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"1. Select Admitted Student"}),j&&e.jsx("button",{type:"button",onClick:()=>xe(null),className:"text-xs text-sky-400 hover:underline cursor-pointer lowercase",children:"(change student)"})]}),it?e.jsxs("div",{className:"p-4 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs text-slate-400 flex items-center justify-center gap-2",children:[e.jsx(ee,{className:"w-4 h-4 animate-spin text-emerald-400"}),"Loading admitted students..."]}):j?e.jsxs("div",{className:"p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-start justify-between",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"text-xs font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-sm",children:j.student?.studentName||j.student?.student_name}),e.jsx("span",{className:"text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono border border-emerald-500/30",children:j.student?.registrationNumber||j.admissionNumber})]}),e.jsxs("p",{className:"text-xs text-emerald-200/80",children:["Course: ",e.jsx("strong",{className:"text-white",children:j.course?.courseName||j.course?.course_name})]}),e.jsxs("p",{className:"text-[11px] text-slate-400",children:["Phone / WhatsApp: ",e.jsx("span",{className:"font-mono text-slate-300",children:j.student?.whatsapp||j.student?.phone1||"N/A"})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsxs("span",{className:"text-xs font-extrabold text-emerald-400 block",children:["₹",Number(j.courseFees||j.course?.courseFees||0).toLocaleString("en-IN")]}),e.jsx("span",{className:"text-[10px] text-emerald-400/70 font-semibold uppercase",children:Number(j.feeModesId)===1?"Monthly Rate":"Total Fee"})]})]}):e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"relative",children:[e.jsx(Ce,{className:"w-4 h-4 text-slate-400 absolute left-3 top-3"}),e.jsx("input",{type:"text",value:Re,onChange:t=>ut(t.target.value),placeholder:"Search student by name, registration #, or WhatsApp...",className:"w-full bg-slate-800/90 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"})]}),e.jsxs("div",{className:"max-h-48 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/60 divide-y divide-slate-800/60",children:[R.filter(t=>{if(!Re.trim())return!0;const s=Re.toLowerCase(),a=(t.student?.studentName||t.student?.student_name||"").toLowerCase(),o=(t.admissionNumber||t.student?.registrationNumber||"").toLowerCase(),r=(t.student?.whatsapp||t.student?.phone1||"").toLowerCase(),n=(t.course?.courseName||t.course?.course_name||"").toLowerCase();return a.includes(s)||o.includes(s)||r.includes(s)||n.includes(s)}).map(t=>e.jsxs("div",{onClick:()=>bs(t),className:"p-2.5 hover:bg-emerald-500/10 transition cursor-pointer flex items-center justify-between group",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs font-bold text-slate-200 group-hover:text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:t.student?.studentName||t.student?.student_name}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono",children:t.student?.registrationNumber||t.admissionNumber})]}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-0.5",children:["Course: ",e.jsx("strong",{className:"text-slate-300",children:t.course?.courseName||t.course?.course_name})," • ",e.jsx("span",{children:Number(t.feeModesId)===1?"Monthly Plan":"Lumpsum Plan"})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsxs("span",{className:"text-xs font-bold text-emerald-400",children:["₹",Number(t.courseFees||t.course?.courseFees||0).toLocaleString("en-IN")]}),e.jsx("div",{className:"text-[10px] text-slate-500",children:Number(t.feeModesId)===1?"/ month":"total fee"})]})]},t.admissionId||t.id)),R.length===0&&e.jsx("div",{className:"p-4 text-center text-xs text-slate-400",children:"No admitted students found in database."})]})]})]}),j&&(()=>{const t=Ve(j);if(!t)return null;const s=fs(t,oe);return e.jsxs("div",{className:"space-y-2",children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Us,{className:"w-3.5 h-3.5 text-amber-400"}),e.jsx("span",{children:"2. Current Dues & Accounting Ledger"})]}),e.jsxs("div",{className:"p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs space-y-2",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-300 text-[11px]",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block",children:"Admission Date:"}),e.jsx("span",{className:"font-semibold text-white",children:t.admissionDate||"N/A"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block",children:"Previously Paid:"}),e.jsxs("span",{className:"font-semibold text-white font-mono",children:["₹",t.previousPaid.toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block",children:"Fee Plan:"}),e.jsx("span",{className:"font-semibold text-emerald-400",children:t.isMonthly?`Monthly (₹${t.monthlyRate}/mo)`:"Lump sum Course Fee"})]})]}),t.isMonthly?e.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-dashed border-slate-800",children:[t.clearedMonthsList.length>0?e.jsxs("div",{className:"text-[11px] text-slate-400",children:[e.jsx("span",{className:"text-emerald-400 font-semibold",children:"Months Already Cleared:"})," ",t.clearedMonthsList.join(", ")," (",t.monthsCleared," Months)"]}):e.jsx("div",{className:"text-[11px] text-slate-400 italic",children:"No prior monthly installments recorded."}),e.jsxs("div",{className:"p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-between text-xs",children:[e.jsxs("span",{className:"font-bold flex items-center gap-1.5",children:[e.jsx(z,{className:"w-4 h-4 text-amber-400"}),"Next Due Month: ",t.nextDueMonth]}),e.jsxs("span",{className:"font-extrabold font-mono text-amber-400",children:["Due: ₹",t.monthlyRate.toLocaleString("en-IN"),"/-"]})]})]}):e.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-dashed border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Total Course Fee:"}),e.jsxs("span",{className:"font-bold text-white font-mono",children:["₹",t.totalCourseFee.toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-between text-xs",children:[e.jsxs("span",{className:"font-bold flex items-center gap-1.5",children:[e.jsx(z,{className:"w-4 h-4 text-amber-400"}),"Outstanding Balance Due:"]}),e.jsxs("span",{className:"font-extrabold font-mono text-amber-400",children:["₹",t.balanceDue.toLocaleString("en-IN"),"/-"]})]})]})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsx("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider",children:"3. Payment Details"}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center text-xs mb-1.5",children:[e.jsx("span",{className:"text-slate-300 font-semibold",children:"Amount Received (₹):"}),t.isMonthly&&e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>B(t.monthlyRate.toString()),className:"text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer",children:["1 Mo (₹",t.monthlyRate,")"]}),e.jsxs("button",{type:"button",onClick:()=>B((t.monthlyRate*2).toString()),className:"text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer",children:["2 Mos (₹",t.monthlyRate*2,")"]}),e.jsxs("button",{type:"button",onClick:()=>B((t.monthlyRate*3).toString()),className:"text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer",children:["3 Mos (₹",t.monthlyRate*3,")"]})]})]}),e.jsxs("div",{className:"relative",children:[e.jsx(Xe,{className:"w-4 h-4 text-slate-400 absolute left-3 top-3"}),e.jsx("input",{type:"number",min:"1",step:"any",value:oe,onChange:a=>B(a.target.value),placeholder:"Enter amount received...",required:!0,className:"w-full bg-slate-800/90 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white font-mono font-bold focus:outline-none focus:border-emerald-500"})]}),t.isMonthly&&s.length>0&&e.jsxs("div",{className:"mt-1.5 text-[11px] text-emerald-400 flex items-center gap-1 font-medium bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20",children:[e.jsx(Se,{className:"w-3.5 h-3.5 text-emerald-400 shrink-0"}),e.jsxs("span",{children:["This payment clears: ",e.jsx("strong",{children:s.join(", ")})," (",s.length," Month",s.length>1?"s":"",")"]})]}),!t.isMonthly&&oe&&e.jsxs("div",{className:"mt-1.5 text-[11px] text-slate-300 flex items-center justify-between bg-slate-800/70 p-2 rounded-lg border border-slate-700",children:[e.jsx("span",{children:"Remaining Balance after this payment:"}),e.jsxs("strong",{className:"font-mono text-amber-400",children:["₹",Math.max(0,t.balanceDue-Number(oe)).toLocaleString("en-IN"),"/-"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"text-xs text-slate-300 font-semibold mb-1 block",children:"Payment Mode:"}),e.jsxs("select",{value:dt,onChange:a=>Yt(a.target.value),className:"w-full bg-slate-800/90 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer",children:[e.jsx("option",{value:"Cash",children:"Cash"}),e.jsx("option",{value:"UPI",children:"UPI / Google Pay / PhonePe"}),e.jsx("option",{value:"Bank Transfer",children:"Bank Transfer (NEFT/IMPS)"}),e.jsx("option",{value:"Card",children:"Debit / Credit Card"}),e.jsx("option",{value:"Cheque",children:"Cheque"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"text-xs text-slate-300 font-semibold mb-1 block",children:"Payment Date:"}),e.jsx("input",{type:"date",value:ct,onChange:a=>Qt(a.target.value),max:new Date().toISOString().split("T")[0],className:"w-full bg-slate-800/90 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"})]})]})]})]})})(),e.jsxs("div",{className:"pt-3 border-t border-slate-800 flex items-center justify-end gap-2.5",children:[e.jsx("button",{type:"button",onClick:()=>se(!1),className:"px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:"Cancel"}),e.jsx("button",{type:"submit",disabled:mt||!j||!oe,className:"px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white transition flex items-center gap-2 shadow-lg shadow-emerald-500/25 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",children:mt?e.jsxs(e.Fragment,{children:[e.jsx(ee,{className:"w-3.5 h-3.5 animate-spin"}),e.jsx("span",{children:"Recording Payment..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Xe,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Confirm & Record Payment"})]})})]})]})]})})}),e.jsx(De,{children:x&&e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto",children:e.jsxs(Ne.div,{initial:{scale:.95,opacity:0,y:10},animate:{scale:1,opacity:1,y:0},exit:{scale:.95,opacity:0,y:10},className:"w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-4 sm:p-6 space-y-4 my-auto max-h-[95vh] flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30",children:e.jsx(Qe,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsxs("h3",{className:"font-bold text-white text-base sm:text-lg flex items-center gap-2",children:["Official Fee Receipt Voucher",e.jsx("span",{className:"text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30",children:"Official"})]}),e.jsx("p",{className:"text-xs text-sky-400 font-mono",children:x.receiptNo||x.receipt_no})]})]}),e.jsx("button",{onClick:()=>me(null),className:"p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",title:"Close Voucher",children:e.jsx(H,{className:"w-5 h-5"})})]}),e.jsx("div",{className:"overflow-y-auto pr-1 flex-1 py-1",children:e.jsxs("div",{ref:te,className:"w-full max-w-xl mx-auto bg-white text-slate-900 rounded-2xl shadow-xl overflow-hidden relative border border-slate-200 p-5 sm:p-6 select-text font-serif",style:{backgroundColor:"#ffffff"},children:[e.jsx("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.07]",children:e.jsx("img",{src:je||fe,alt:"Watermark",className:"w-64 h-auto transform -rotate-25"})}),e.jsx("div",{className:"absolute top-[56%] right-[8%] transform -translate-y-1/2 -rotate-12 z-20 pointer-events-none",children:e.jsx("img",{src:Te||ve,alt:"Paid Stamp",className:"w-28 sm:w-32 opacity-70 drop-shadow-md"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"text-center border-b-2 border-[#1a3e6f] pb-3",children:[e.jsxs("div",{className:"flex items-center justify-center gap-2.5 mb-1",children:[e.jsx("img",{src:je||fe,alt:"Coder & AccoTax Logo",className:"h-9 w-auto"}),e.jsx("span",{className:"text-2xl font-bold tracking-tight text-[#1a3e6f]",children:"CODER & ACCOTAX"})]}),e.jsx("p",{className:"text-[10px] text-slate-600 font-sans",children:"Quality Education | Professional Training | Tax Solutions"}),e.jsx("p",{className:"text-[9px] text-slate-500 font-sans mt-0.5",children:"25(10/A) Shibtala Road, PO-N C Pukur, Barrackpore, Kolkata-700122"}),e.jsxs("div",{className:"flex items-center justify-center gap-4 text-[9px] text-slate-500 font-sans mt-0.5",children:[e.jsx("span",{children:"📞 +91 70037 56860"}),e.jsx("span",{children:"✉️ info@codernaccotax.co.in"})]}),e.jsx("div",{className:"mt-2.5",children:e.jsx("span",{className:"text-xs uppercase font-bold tracking-wider px-3.5 py-1 bg-slate-100 text-slate-800 rounded-full border border-slate-200 font-sans",children:"Fee Payment Receipt"})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-sans",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[9px] uppercase tracking-wider text-slate-500 font-bold block",children:"Registration No."}),e.jsx("span",{className:"font-mono font-bold text-slate-800 text-xs",children:x.registrationNumber||x.registration_number||x.student?.registration_number||"N/A"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[9px] uppercase tracking-wider text-slate-500 font-bold block",children:"Receipt No."}),e.jsx("span",{className:"font-mono font-bold text-sky-700 text-xs",children:x.receiptNo||x.receipt_no})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[9px] uppercase tracking-wider text-slate-500 font-bold block",children:"Payment Date"}),e.jsx("span",{className:"font-medium text-slate-800",children:x.paymentDate?new Date(x.paymentDate).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}):"N/A"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[9px] uppercase tracking-wider text-slate-500 font-bold block",children:"Payment Mode"}),e.jsx("span",{className:"font-bold text-emerald-700",children:x.paymentMode||x.payment_mode||"Cash"})]})]}),e.jsxs("div",{className:"font-sans",children:[e.jsx("div",{className:"text-xs font-bold text-[#1a3e6f] border-l-3 border-[#1a3e6f] pl-2 mb-1.5 uppercase tracking-wide",children:"Student & Course Details"}),e.jsx("table",{className:"w-full text-xs border-collapse",children:e.jsxs("tbody",{children:[e.jsxs("tr",{className:"border-b border-slate-200",children:[e.jsx("td",{className:"py-1.5 text-slate-600 font-semibold w-1/3",children:"Student Name"}),e.jsx("td",{className:"py-1.5 text-slate-900 font-bold",children:x.studentName||x.student_name||x.student?.student_name})]}),e.jsxs("tr",{className:"border-b border-slate-200",children:[e.jsx("td",{className:"py-1.5 text-slate-600 font-semibold",children:"Phone Number"}),e.jsx("td",{className:"py-1.5 text-slate-800",children:x.studentPhone||x.phone||x.student?.whatsapp||x.student?.phone||"N/A"})]}),e.jsxs("tr",{className:"border-b border-slate-200",children:[e.jsx("td",{className:"py-1.5 text-slate-600 font-semibold",children:"Course Enrolled"}),e.jsx("td",{className:"py-1.5 text-slate-900 font-medium",children:x.courseName||x.course_name||x.course?.course_name})]}),V(x)?.admissionDateFormatted&&V(x).admissionDateFormatted!=="N/A"&&e.jsxs("tr",{className:"border-b border-slate-200",children:[e.jsx("td",{className:"py-1.5 text-slate-600 font-semibold",children:"Admission Date"}),e.jsx("td",{className:"py-1.5 text-slate-900 font-bold",children:V(x).admissionDateFormatted})]}),be(x)!=="—"&&e.jsxs("tr",{className:"border-b border-slate-200",children:[e.jsx("td",{className:"py-1.5 text-slate-600 font-semibold",children:V(x)?.isMonthly?"Coverage Period":"Payment Classification"}),e.jsx("td",{className:"py-1.5 text-slate-900 font-bold",children:be(x)})]})]})})]}),(()=>{const t=V(x);return e.jsxs("div",{className:"p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 font-sans space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-xs font-bold text-slate-700",children:t?.isMonthly?"Monthly Installment Paid":"Total Course Fee"}),e.jsxs("span",{className:"text-base font-extrabold text-slate-900",children:["₹",Number(t?.isMonthly?x.amountPaid||x.amount_paid||0:t?.totalCourseFee||x.amountPaid||0).toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"text-slate-600",children:"Payment Status:"}),t?.isMonthly?e.jsx("span",{className:"font-bold text-emerald-700 flex items-center gap-1 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px] border border-emerald-300",children:"✓ Monthly Fee Paid"}):t?.balanceDue>0?e.jsxs("span",{className:"font-bold text-amber-700 flex items-center gap-1 bg-amber-100/80 px-2 py-0.5 rounded-full text-[11px] border border-amber-300",children:["⚠️ Part Payment (Due: ₹",t?.balanceDue?.toLocaleString("en-IN"),"/-)"]}):t?.previousPaid>0?e.jsx("span",{className:"font-bold text-emerald-700 flex items-center gap-1 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px] border border-emerald-300",children:"✓ Final Payment (Paid in Full)"}):e.jsx("span",{className:"font-bold text-emerald-700 flex items-center gap-1 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px] border border-emerald-300",children:"✓ Paid in Full"})]}),!t?.isMonthly&&e.jsxs("div",{className:"pt-2 border-t border-dashed border-sky-300 text-xs space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Total Agreed Course Fee:"}),e.jsxs("span",{className:"font-bold text-slate-800 font-mono",children:["₹",t?.totalCourseFee?.toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Previous Payments Considered:"}),e.jsxs("span",{className:"font-bold text-slate-800 font-mono",children:["₹",t?.previousPaid?.toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Current Payment (This Voucher):"}),e.jsxs("span",{className:"font-bold text-emerald-700 font-mono",children:["₹",Number(x.amountPaid||x.amount_paid||0).toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px] pt-1 border-t border-slate-200",children:[e.jsx("span",{className:"font-semibold text-slate-700",children:"Total Cumulative Paid:"}),e.jsxs("span",{className:"font-extrabold text-[#1a3e6f] font-mono",children:["₹",t?.totalPaidToDate?.toLocaleString("en-IN"),"/-"]})]}),t?.balanceDue>0?e.jsxs("div",{className:"p-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-[11px] flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"text-amber-600 text-xs",children:"⚠️"}),e.jsx("span",{className:"font-bold",children:"Outstanding Balance Due:"})]}),e.jsxs("span",{className:"font-mono font-black text-amber-800 text-xs",children:["₹",t.balanceDue.toLocaleString("en-IN"),"/-"]})]}):e.jsxs("div",{className:"p-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-[11px] flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx(Se,{className:"w-3.5 h-3.5 text-emerald-600"}),e.jsx("span",{className:"font-bold",children:"Course Fee Status:"})]}),e.jsx("span",{className:"font-mono font-bold text-emerald-800",children:"100% Cleared (₹0 Due)"})]})]}),t?.isMonthly&&e.jsxs("div",{className:"pt-2 border-t border-dashed border-sky-300 text-xs space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Monthly Fee Rate:"}),e.jsxs("span",{className:"font-bold text-slate-800 font-mono",children:["₹",t.monthlyRate.toLocaleString("en-IN"),"/- per month"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Previous Payments Considered:"}),e.jsxs("span",{className:"font-bold text-slate-800 font-mono",children:["₹",t.previousPaid.toLocaleString("en-IN"),"/-"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-600 text-[11px]",children:[e.jsx("span",{children:"Total Cumulative Paid to Date:"}),e.jsxs("span",{className:"font-bold text-[#1a3e6f] font-mono",children:["₹",t.totalPaidToDate.toLocaleString("en-IN"),"/-"]})]}),t.coveredMonthsText&&e.jsxs("div",{className:"p-2 rounded-lg bg-emerald-100/70 border border-emerald-300 text-emerald-900 text-[11px] flex items-start gap-1.5",children:[e.jsx(Se,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"Months Cleared by this Payment:"})," ",e.jsx("span",{className:"font-semibold",children:t.coveredMonthsText})," ",e.jsxs("span",{className:"text-[10px] bg-emerald-200 text-emerald-800 px-1.5 py-0.2 rounded font-bold",children:[t.coveredMonths.length," Months"]})]})]}),t.nextDueMonth&&e.jsxs("div",{className:"p-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-[11px] flex items-start justify-between",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"text-amber-600 text-xs",children:"⚠️"}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"Next Due Month:"})," ",e.jsx("span",{className:"font-extrabold text-amber-800",children:t.nextDueMonth})]})]}),e.jsxs("span",{className:"font-mono font-extrabold text-amber-800",children:["Due: ₹",t.dueAmount.toLocaleString("en-IN"),"/-"]})]})]}),e.jsxs("div",{className:"pt-2 border-t border-dashed border-sky-300 text-[11px] text-slate-700 italic font-medium",children:["Amount in words: Rupees ",Dt(Number(x.amountPaid||x.amount_paid||0))]})]})})(),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-purple-50/70 border border-purple-200 font-sans",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("p",{className:"text-xs font-bold text-purple-900",children:"📱 Pay Online via UPI"}),e.jsx("p",{className:"text-[9px] text-slate-600",children:"Scan official QR to pay installments or verify"}),e.jsx("p",{className:"text-[9px] text-slate-500",children:"Works with Google Pay, PhonePe, Paytm, etc."}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 mt-1.5",children:[e.jsx("div",{className:"px-2 py-0.5 rounded bg-white border border-purple-200 text-[10px] font-mono font-bold text-[#1a3e6f] shadow-xs",children:"UPI ID: codernaccotax@okhdfcbank"}),e.jsx("div",{className:"px-2 py-0.5 rounded bg-white border border-purple-200 text-[10px] font-mono font-bold text-[#1a3e6f] shadow-xs",children:"UPI ID: 9432456083@upi"})]})]}),e.jsx("div",{className:"shrink-0 bg-white p-1 rounded-lg border border-purple-200 shadow-sm flex items-center justify-center",children:e.jsx("img",{src:_e||ke,alt:"CNAT Official Payment QR",className:"w-20 h-24 object-contain rounded"})})]}),e.jsxs("div",{className:"p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-center text-[10px] font-sans text-slate-700",children:[e.jsx("span",{className:"font-bold text-emerald-800",children:"💰 Collected By:"})," ",kt(),e.jsx("span",{className:"text-slate-400 mx-2",children:"|"}),e.jsx("span",{className:"font-bold text-emerald-800",children:"📋 Designation:"})," ",Pt()]}),e.jsxs("div",{className:"pt-4 flex justify-between items-end font-sans",children:[e.jsxs("div",{className:"text-center w-40",children:[e.jsx("p",{className:"text-[9px] text-slate-500 mb-1",children:"Student's Signature"}),e.jsx("div",{className:"border-t border-slate-300 pt-1 text-[10px] font-semibold text-slate-700",children:"(Student)"})]}),e.jsxs("div",{className:"text-center w-44 flex flex-col items-center",children:[e.jsx("div",{className:"h-10 flex items-end justify-center mb-0.5",children:e.jsx("img",{src:Fe||Pe,alt:"Authorized Signature",className:"max-h-9 w-auto object-contain pointer-events-none"})}),e.jsx("p",{className:"text-[9px] text-slate-500 mb-0.5",children:"Authorized Signatory"}),e.jsx("div",{className:"w-full border-t border-slate-300 pt-1 text-[10px] font-semibold text-slate-800",children:"(Coder & AccoTax)"})]})]}),e.jsxs("div",{className:"text-center border-t border-slate-200 pt-2 text-[8px] text-slate-500 font-sans space-y-0.5",children:[e.jsx("p",{children:"This is a computer generated receipt - Valid without physical signature"}),e.jsxs("p",{className:"text-slate-600",children:["📞 For query: ",e.jsx("strong",{children:"7003756860"})," | 🌐 Visit: ",e.jsx("strong",{children:"www.codernaccotax.co.in"})]}),e.jsx("p",{className:"text-[#1a3e6f] font-bold text-[9px]",children:"✨ Thank you for choosing Coder & AccoTax! ✨"})]})]})]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-800 shrink-0",children:[e.jsx("button",{type:"button",onClick:()=>me(null),className:"px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer",children:"Close"}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap justify-end",children:[e.jsxs("button",{type:"button",onClick:()=>{x&&Be(x)},className:"px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition flex items-center gap-1.5 cursor-pointer",title:"Edit this payment receipt",children:[e.jsx(Ke,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Edit Payment"})]}),e.jsxs("button",{type:"button",onClick:()=>Ss(x),disabled:nt,className:"px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50",title:"Save voucher as high-quality JPG image",children:[e.jsx(zs,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:nt?"Saving...":"Save JPG"})]}),e.jsxs("button",{type:"button",onClick:()=>$t(x),disabled:rt,className:"px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 cursor-pointer disabled:opacity-50",title:"Send voucher image and details to student on WhatsApp",children:[e.jsx(Y,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:rt?"Preparing...":"WhatsApp"})]}),e.jsxs("button",{type:"button",onClick:()=>At(x),className:"px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition flex items-center gap-1.5 cursor-pointer",title:"View & Print Full Student Account Statement",children:[e.jsx(Z,{className:"w-4 h-4"}),e.jsx("span",{children:"View Student Ledger"})]}),e.jsxs("button",{type:"button",onClick:()=>Tt(x),className:"px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-sky-600 hover:from-emerald-400 hover:to-sky-500 text-white transition flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 cursor-pointer",title:"Print clean official A4 / slip receipt",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsx("span",{children:"Print Official Voucher"})]})]})]})]})})}),e.jsx(De,{children:Kt&&e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto",children:e.jsxs(Ne.div,{initial:{scale:.95,opacity:0,y:10},animate:{scale:1,opacity:1,y:0},exit:{scale:.95,opacity:0,y:10},className:"w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-5 sm:p-6 space-y-4 my-auto max-h-[95vh] flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30",children:e.jsx(Z,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-white text-base sm:text-lg",children:"Student Fee Ledger"}),e.jsx("p",{className:"text-xs text-slate-400",children:"View and print account statement based on Admission ID"})]})]}),e.jsx("button",{type:"button",onClick:()=>Ee(!1),className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:e.jsx(H,{className:"w-5 h-5"})})]}),e.jsx("div",{className:"space-y-2",children:e.jsxs("form",{onSubmit:t=>{t.preventDefault();const s=_.trim();s&&(J.length>0?O(J[0].admissionId||J[0].id):O(s))},className:"space-y-1.5",children:[e.jsxs("div",{className:"relative flex items-center gap-2",children:[e.jsxs("div",{className:"relative flex-1",children:[e.jsx(Ce,{className:"w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),e.jsx("input",{type:"text",autoFocus:!0,value:_,onChange:t=>Ue(t.target.value),placeholder:"Search by Admission ID (e.g. 14), Reg #, Student Name, Phone, Course...",className:"w-full bg-slate-800/90 border border-indigo-500/40 focus:border-indigo-400 rounded-2xl pl-10 pr-9 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-inner"}),_&&e.jsx("button",{type:"button",onClick:()=>Ue(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white",children:e.jsx(H,{className:"w-3.5 h-3.5"})})]}),e.jsxs("button",{type:"submit",disabled:pt||!_.trim(),className:"px-4 py-2.5 rounded-2xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white transition disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0 shadow-lg shadow-indigo-600/25",children:[pt?e.jsx(ee,{className:"w-3.5 h-3.5 animate-spin"}):e.jsx(we,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"View Ledger"})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 px-1",children:[e.jsx("span",{children:_.trim()?`Found ${J.length} matching admission${J.length===1?"":"s"}`:`Showing all ${R.length} admitted students`}),e.jsxs("span",{className:"text-[10px] text-indigo-300",children:["Press ",e.jsx("kbd",{className:"px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[9px]",children:"Enter ↵"})," to open"]})]})]})}),e.jsx("div",{className:"max-h-72 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/70 divide-y divide-slate-800/60 p-1",children:it?e.jsxs("div",{className:"p-6 text-center text-xs text-slate-400 flex items-center justify-center gap-2",children:[e.jsx(ee,{className:"w-4 h-4 animate-spin text-indigo-400"}),e.jsx("span",{children:"Loading admissions catalog..."})]}):J.length>0?J.map(t=>{const s=t.admissionId||t.id,a=t.student?.studentName||t.student?.student_name||"Unknown Student",o=t.student?.registrationNumber||t.student?.registration_number,r=t.admissionNumber,n=t.course?.courseName||t.course?.course_name||"Course",c=t.student?.whatsapp||t.student?.phone1,l=Number(t.feeModesId)===1;return e.jsxs("div",{onClick:()=>O(s),className:"p-3 hover:bg-indigo-500/10 rounded-xl transition cursor-pointer flex items-center justify-between group gap-3",children:[e.jsxs("div",{className:"space-y-1 min-w-0",children:[e.jsxs("div",{className:"text-xs font-bold text-slate-200 group-hover:text-indigo-300 flex items-center gap-2 flex-wrap",children:[e.jsx("span",{className:"text-sm text-white",children:a}),e.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono font-bold",children:["ID: #",s]}),r&&e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono",children:r}),o&&e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 font-mono",children:o})]}),e.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center gap-2 flex-wrap",children:[e.jsxs("span",{children:["Course: ",e.jsx("strong",{className:"text-slate-300",children:n})]}),e.jsx("span",{children:"•"}),e.jsx("span",{className:l?"text-sky-400 font-medium":"text-amber-400 font-medium",children:l?"Monthly Plan":"Lump sum"}),c&&e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"•"}),e.jsxs("span",{className:"font-mono text-slate-400",children:["📞 ",c]})]})]})]}),e.jsx("div",{className:"text-right shrink-0",children:e.jsxs("button",{type:"button",className:"px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600/20 text-indigo-300 group-hover:bg-indigo-600 group-hover:text-white transition cursor-pointer flex items-center gap-1 shadow-sm",children:[e.jsx("span",{children:"Open Ledger"}),e.jsx("span",{children:"→"})]})})]},s)}):e.jsxs("div",{className:"p-6 text-center text-xs text-slate-400 space-y-2",children:[e.jsxs("p",{children:["No student found locally matching ",e.jsxs("strong",{className:"text-indigo-300",children:['"',_,'"']})]}),e.jsxs("button",{type:"button",onClick:()=>O(_.trim()),className:"px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer",children:['Search backend database for "',_,'" →']})]})})]})})}),e.jsxs(De,{children:[Jt&&i&&e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto",children:e.jsxs(Ne.div,{initial:{scale:.95,opacity:0,y:10},animate:{scale:1,opacity:1,y:0},exit:{scale:.95,opacity:0,y:10},className:"w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-5 sm:p-6 space-y-4 my-auto max-h-[95vh] flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30",children:e.jsx(Z,{className:"w-5 h-5"})}),e.jsxs("div",{children:[e.jsxs("h3",{className:"font-bold text-white text-base sm:text-lg flex items-center gap-2",children:[e.jsx("span",{children:"Student Fee Ledger Statement"}),e.jsxs("span",{className:"text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-mono font-bold",children:["Admission #",i.admission?.admissionId," (",i.admission?.admissionNumber,")"]})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Complete fee accounting audit, transaction timeline & dues clearance"})]})]}),e.jsx("button",{type:"button",onClick:()=>Oe(!1),className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:e.jsx(H,{className:"w-5 h-5"})})]}),e.jsxs("div",{className:"space-y-4 overflow-y-auto pr-1 flex-1",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5",children:[e.jsx("div",{className:"font-bold text-indigo-400 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-800",children:"👤 Student Information"}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Name:"}),e.jsx("strong",{className:"text-white text-sm",children:i.student?.name})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Registration #:"}),e.jsx("span",{className:"font-mono font-semibold text-slate-200",children:i.student?.registrationNumber||"N/A"})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Phone / WhatsApp:"}),e.jsx("span",{className:"font-mono text-slate-200",children:i.student?.whatsapp||i.student?.phone||"N/A"})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"City / Address:"}),e.jsx("span",{className:"text-slate-300",children:i.student?.city||i.student?.address||"Barrackpore"})]})]}),e.jsxs("div",{className:"p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5",children:[e.jsxs("div",{className:"flex items-center justify-between pb-1 border-b border-slate-800",children:[e.jsx("div",{className:"font-bold text-indigo-400 uppercase tracking-wider text-[11px]",children:"📚 Academic Enrollment"}),e.jsxs("button",{type:"button",onClick:()=>We({admissionId:i.admission?.admissionId||i.admission?.id,admissionNumber:i.admission?.admissionNumber,studentName:i.student?.name,courseName:i.course?.name,admissionDate:i.admission?.admissionDate,completionDate:i.admission?.completionDate,courseStatusId:i.admission?.courseStatusId,courseStatusName:i.admission?.courseStatusName}),className:"px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 transition cursor-pointer flex items-center gap-1 shadow-sm",title:"Mark Completed / Discontinued & Assign Closing Date",children:[e.jsx(Ze,{className:"w-3 h-3"}),e.jsx("span",{children:"Set Status & Closing Date"})]})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Enrolled Course:"}),e.jsx("strong",{className:"text-white",children:i.course?.name})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Course Status:"}),e.jsx("span",{className:`text-[10px] font-bold px-2 py-0.5 rounded-full border ${Number(i.admission?.courseStatusId)===2||i.admission?.courseStatusName==="Completed"?"bg-blue-500/15 text-blue-400 border-blue-500/30":Number(i.admission?.courseStatusId)===3||i.admission?.courseStatusName==="Incomplete"?"bg-rose-500/15 text-rose-400 border-rose-500/30":"bg-emerald-500/15 text-emerald-400 border-emerald-500/30"}`,children:i.admission?.courseStatusName||(i.admission?.completionDate?"Completed":"Ongoing")})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Admission Date:"}),e.jsx("span",{className:"text-slate-200 font-semibold",children:i.admission?.admissionDate||"N/A"})]}),i.admission?.completionDate&&e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Closing Date:"}),e.jsx("span",{className:"text-amber-300 font-mono font-bold",children:i.admission?.completionDate})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Fee Mode:"}),e.jsx("span",{className:"text-emerald-400 font-bold",children:i.admission?.feeMode})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Agreed Fee Rate:"}),e.jsxs("span",{className:"font-mono font-bold text-emerald-400",children:["₹",Number(i.admission?.agreedFee||0).toLocaleString("en-IN"),"/- ",i.admission?.isMonthly?"per month":"total"]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-center",children:[e.jsxs("div",{className:"p-3 rounded-2xl bg-slate-950/80 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:i.admission?.isMonthly?"Monthly Rate":"Course Fee"}),e.jsxs("div",{className:"text-lg font-black text-white mt-0.5",children:["₹",Number(i.admission?.isMonthly?i.summary?.monthlyRate:i.summary?.totalCourseFee).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"p-3 rounded-2xl bg-slate-950/80 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Cumulative Paid"}),e.jsxs("div",{className:"text-lg font-black text-emerald-400 mt-0.5",children:["₹",Number(i.summary?.totalPaid||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"p-3 rounded-2xl bg-slate-950/80 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:i.admission?.isMonthly?"Total Balance Due":"Balance Due"}),e.jsxs("div",{className:`text-lg font-black mt-0.5 ${Number(i.summary?.balanceDue??i.summary?.dueAmount??0)>0?"text-amber-400":"text-emerald-400"}`,children:["₹",Number(i.summary?.balanceDue??i.summary?.dueAmount??0).toLocaleString("en-IN")]}),i.admission?.isMonthly&&e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5 truncate",children:(i.summary?.unpaidMonthsCount||0)>0?`${i.summary.unpaidMonthsCount} mos due (${i.summary?.nextDueMonth})`:i.summary?.nextDueMonth?`Next: ${i.summary.nextDueMonth}`:"Up to Date"})]}),e.jsxs("div",{className:"p-3 rounded-2xl bg-slate-950/80 border border-slate-800",children:[e.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Account Status"}),e.jsxs("div",{className:`text-xs font-black mt-1.5 flex items-center justify-center gap-1 ${i.summary?.isPaidInFull||i.admission?.isMonthly&&(i.summary?.unpaidMonthsCount||0)<=0?"text-emerald-400":"text-amber-400"}`,children:[i.summary?.isPaidInFull||i.admission?.isMonthly&&(i.summary?.unpaidMonthsCount||0)<=0?e.jsx(Se,{className:"w-3.5 h-3.5 shrink-0"}):e.jsx(z,{className:"w-3.5 h-3.5 shrink-0"}),e.jsx("span",{className:"truncate",children:i.admission?.isMonthly?i.summary?.unpaidMonthsCount>0?`${i.summary.unpaidMonthsCount} Mos Overdue`:`${i.summary?.clearedMonthsCount||0} Mos Cleared`:i.summary?.isPaidInFull?i.summary?.statusBadge?.includes("Final Payment")?"Final Payment Cleared":"Paid in Full":"Part Payment"})]})]})]}),i.admission?.isMonthly&&e.jsxs("div",{className:`p-3 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${(i.summary?.unpaidMonthsCount||0)>0?"bg-amber-950/20 border-amber-500/30":"bg-emerald-950/20 border-emerald-500/30"}`,children:[e.jsxs("div",{children:[e.jsx("strong",{className:"text-emerald-300",children:"✓ Cleared Months:"})," ",e.jsxs("span",{className:"text-slate-200",children:[i.summary?.clearedMonthsText||"None recorded yet"," (",i.summary?.clearedMonthsCount||0," Mos)"]})]}),(i.summary?.unpaidMonthsCount||0)>0?e.jsxs("div",{className:"text-amber-400 font-bold flex items-center gap-1",children:[e.jsx(z,{className:"w-3.5 h-3.5 shrink-0"}),e.jsxs("span",{children:["Overdue: ",i.summary?.pendingMonthsText||i.summary?.nextDueMonth," (",i.summary?.unpaidMonthsCount," Mos = ₹",Number(i.summary?.balanceDue??i.summary?.dueAmount??0).toLocaleString("en-IN"),"/- )"]})]}):i.summary?.nextDueMonth&&e.jsxs("div",{className:"text-emerald-400 font-bold",children:["✓ All cleared up to date (Next Due: ",i.summary.nextDueMonth,")"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"flex items-center justify-between text-xs",children:e.jsxs("span",{className:"font-bold text-slate-300 uppercase tracking-wider",children:["Transaction History (",i.transactions?.length||0," Receipts)"]})}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/60",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-400 border-b border-slate-800 text-[11px]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-center w-10",children:"#"}),e.jsx("th",{className:"p-3",children:"Payment Date"}),e.jsx("th",{className:"p-3",children:"Receipt No"}),e.jsx("th",{className:"p-3",children:"Coverage / Description"}),e.jsx("th",{className:"p-3",children:"Mode"}),e.jsx("th",{className:"p-3 text-right",children:"Amount Paid"}),e.jsx("th",{className:"p-3 text-right",children:"Cumulative Total"}),e.jsx("th",{className:"p-3",children:"Collector"}),e.jsx("th",{className:"p-3 text-center",children:"Action"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60",children:(i.transactions||[]).length>0?i.transactions.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition",children:[e.jsx("td",{className:"p-3 text-center text-slate-400",children:t.slNo}),e.jsx("td",{className:"p-3 text-slate-200 font-medium",children:t.paymentDate||"N/A"}),e.jsx("td",{className:"p-3 font-mono font-bold text-emerald-400",children:t.receiptNo}),e.jsx("td",{className:"p-3 text-slate-300",children:t.coveragePeriod}),e.jsx("td",{className:"p-3 text-slate-300",children:t.paymentMode}),e.jsxs("td",{className:"p-3 text-right font-mono font-bold text-emerald-300",children:["₹",Number(t.amountPaid||0).toLocaleString("en-IN"),"/-"]}),e.jsxs("td",{className:"p-3 text-right font-mono font-bold text-indigo-300",children:["₹",Number(t.runningTotal||0).toLocaleString("en-IN"),"/-"]}),e.jsx("td",{className:"p-3 text-slate-400",children:t.collectedBy}),e.jsx("td",{className:"p-3 text-center",children:e.jsx("button",{type:"button",onClick:()=>{const s=k.find(a=>String(a.id||a.receiptId||a.receiptNo||a.receipt_no)===String(t.receiptId||t.receiptNo))||{id:t.receiptId,receiptId:t.receiptId,receiptNo:t.receiptNo,amountPaid:t.amountPaid,paymentMode:t.paymentMode,paymentDate:t.paymentDate,remarks:t.remarks,student:i?.student,course:i?.course,studentName:i?.student?.name,courseName:i?.course?.name,admissionId:i?.admission?.admissionId||i?.admission?.id};Be(s)},className:"p-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition cursor-pointer",title:"Edit Payment Receipt",children:e.jsx(Ke,{className:"w-3.5 h-3.5"})})})]},t.receiptId||t.slNo)):e.jsx("tr",{children:e.jsx("td",{colSpan:9,className:"p-6 text-center text-slate-500",children:"No payment receipts recorded for this admission yet."})})}),e.jsx("tfoot",{className:"bg-slate-900/90 font-bold border-t border-slate-800 text-xs",children:e.jsxs("tr",{children:[e.jsx("td",{colSpan:5,className:"p-3 text-right text-slate-400 uppercase",children:"Total Cumulative Paid:"}),e.jsxs("td",{className:"p-3 text-right font-mono text-emerald-400 text-sm",children:["₹",Number(i.summary?.totalPaid||0).toLocaleString("en-IN"),"/-"]}),e.jsxs("td",{className:"p-3 text-right font-mono text-indigo-400 text-sm",children:["₹",Number(i.summary?.totalPaid||0).toLocaleString("en-IN"),"/-"]}),e.jsx("td",{colSpan:2}),e.jsx("td",{})]})})]})})]})]}),e.jsxs("div",{className:"border-t border-slate-800 pt-3 flex items-center justify-between shrink-0",children:[e.jsx("button",{type:"button",onClick:()=>Oe(!1),className:"px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:"Close"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:()=>Ns(i),className:"px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 cursor-pointer",title:"Share complete statement to student via WhatsApp",children:[e.jsx(Y,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"WhatsApp Statement"})]}),e.jsxs("button",{type:"button",onClick:()=>ys(i),className:"px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-500 to-teal-600 hover:from-indigo-400 hover:to-teal-500 text-white transition flex items-center gap-1.5 shadow-lg shadow-indigo-500/25 cursor-pointer",title:"Print clean official A4 statement",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsx("span",{children:"Print Official A4 Ledger"})]})]})]})]})}),Xt&&e.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto",children:e.jsxs(Ne.div,{initial:{opacity:0,scale:.96},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.96},className:"bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-6xl shadow-2xl p-4 sm:p-6 flex flex-col max-h-[92vh] overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-rose-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner",children:e.jsx(z,{className:"w-5 h-5 stroke-[2.5]"})}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base sm:text-lg font-black text-white flex items-center gap-2",children:[e.jsx("span",{children:"Student & Course-wise Outstanding Due List"}),e.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono",children:"Session 2026–2027"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Audit pending monthly installments & course fee balances across all enrollments • Multi-course support"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:qe,disabled:ze,className:"p-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer",title:"Reload fresh dues data",children:e.jsx(ee,{className:`w-4 h-4 ${ze?"animate-spin text-amber-400":""}`})}),e.jsx("button",{type:"button",onClick:()=>re(!1),className:"p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer",children:e.jsx(H,{className:"w-5 h-5"})})]})]}),e.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-2.5 my-3 shrink-0",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-rose-500/30",children:[e.jsx("div",{className:"text-[10px] font-bold text-rose-400 uppercase tracking-wider",children:"Total Outstanding Due"}),e.jsxs("div",{className:"text-xl font-black font-mono text-rose-300 mt-0.5",children:["₹",Number(P.summary?.totalOutstandingDue||0).toLocaleString("en-IN"),"/-"]}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:"Across all students & courses"})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-amber-500/30",children:[e.jsx("div",{className:"text-[10px] font-bold text-amber-400 uppercase tracking-wider",children:"Students with Dues"}),e.jsxs("div",{className:"text-xl font-black font-mono text-amber-300 mt-0.5",children:[P.summary?.studentsWithDuesCount??0,e.jsxs("span",{className:"text-xs font-normal text-slate-400 ml-1",children:["/ ",P.summary?.totalStudents??0," admitted"]})]}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:"Students with balance pending"})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-purple-500/30",children:[e.jsx("div",{className:"text-[10px] font-bold text-purple-400 uppercase tracking-wider",children:"Multi-Course Students"}),e.jsxs("div",{className:"text-xl font-black font-mono text-purple-300 mt-0.5",children:[P.summary?.multiCourseStudentsCount??0,e.jsx("span",{className:"text-xs font-normal text-slate-400 ml-1",children:"students"})]}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:"Enrolled in 2 or more courses"})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-teal-500/30",children:[e.jsx("div",{className:"text-[10px] font-bold text-teal-400 uppercase tracking-wider",children:"Total Enrollments"}),e.jsxs("div",{className:"text-xl font-black font-mono text-teal-300 mt-0.5",children:[P.summary?.totalEnrollments??0,e.jsx("span",{className:"text-xs font-normal text-slate-400 ml-1",children:"active courses"})]}),e.jsxs("div",{className:"text-[10px] text-slate-400 mt-0.5",children:["As of ",P.summary?.asOfDate||"Today"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 mb-3 space-y-2.5 shrink-0",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center p-0.5 bg-slate-900 border border-slate-700/80 rounded-xl",children:[e.jsxs("button",{type:"button",onClick:()=>ft("STUDENT"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${ue==="STUDENT"?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"text-slate-400 hover:text-white"}`,children:[e.jsx(Bs,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Group by Student (Consolidated)"})]}),e.jsxs("button",{type:"button",onClick:()=>ft("COURSE"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${ue==="COURSE"?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"text-slate-400 hover:text-white"}`,children:[e.jsx(we,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Course-wise Detailed List"})]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:Cs,className:"px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 transition flex items-center gap-1.5 cursor-pointer",title:"Export Dues List to Excel (Student & Course sheets)",children:[e.jsx(Rt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Export Excel"})]}),e.jsxs("button",{type:"button",onClick:ws,className:"px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white transition flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer",title:"Print Official A4 Due Report",children:[e.jsx(ge,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Print A4 Statement"})]})]})]}),e.jsxs("div",{className:"flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 pt-1 border-t border-slate-800/80",children:[e.jsxs("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar",children:[e.jsx("button",{type:"button",onClick:()=>le("DUES_ONLY"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="DUES_ONLY"?"bg-rose-500/25 text-rose-300 border border-rose-500/50 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"Has Dues Only"}),e.jsx("button",{type:"button",onClick:()=>le("MULTI_COURSE"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="MULTI_COURSE"?"bg-purple-500/25 text-purple-300 border border-purple-500/50 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"Multi-Course (2+)"}),e.jsx("button",{type:"button",onClick:()=>le("MONTHLY"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="MONTHLY"?"bg-sky-500/25 text-sky-300 border border-sky-500/50 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"Monthly Dues"}),e.jsx("button",{type:"button",onClick:()=>le("LUMPSUM"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="LUMPSUM"?"bg-amber-500/25 text-amber-300 border border-amber-500/50 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"Course Fee Dues"}),e.jsx("button",{type:"button",onClick:()=>le("CLEARED"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="CLEARED"?"bg-emerald-500/25 text-emerald-300 border border-emerald-500/50 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"Fully Cleared"}),e.jsx("button",{type:"button",onClick:()=>le("ALL"),className:`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${C==="ALL"?"bg-slate-700 text-white border border-slate-600 font-bold":"bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`,children:"All"})]}),e.jsxs("div",{className:"relative min-w-[240px]",children:[e.jsx(Ce,{className:"w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),e.jsx("input",{type:"text",value:W,onChange:t=>gt(t.target.value),placeholder:"Search student, reg #, phone, course...",className:"w-full pl-8 pr-7 py-1 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"}),W&&e.jsx("button",{type:"button",onClick:()=>gt(""),className:"absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer",children:e.jsx(H,{className:"w-3.5 h-3.5"})})]})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto pr-1 space-y-3",children:ze?e.jsxs("div",{className:"flex flex-col items-center justify-center p-12 text-slate-400",children:[e.jsx(ee,{className:"w-8 h-8 animate-spin text-amber-400 mb-3"}),e.jsx("p",{className:"text-sm font-semibold",children:"Calculating student and course-wise dues..."})]}):ue==="STUDENT"?ie.length===0?e.jsxs("div",{className:"p-12 text-center text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800",children:[e.jsx(z,{className:"w-8 h-8 mx-auto text-slate-600 mb-2"}),e.jsx("p",{className:"text-sm",children:"No students match the current dues filter or search criteria."})]}):ie.map(t=>{const s=es[t.studentId];return e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 hover:border-slate-700/90 rounded-xl overflow-hidden transition",children:[e.jsxs("div",{className:"p-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-slate-900/40",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0",children:t.studentName?t.studentName.charAt(0).toUpperCase():"S"}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-sm font-bold text-white",children:t.studentName}),t.hasMultipleCourses&&e.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold flex items-center gap-1",children:[e.jsx("span",{children:"📚"})," ",t.totalCoursesCount," Courses"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-0.5",children:[e.jsx("span",{className:"font-mono text-slate-300 bg-slate-800/80 px-1.5 py-0.5 rounded text-[10px]",children:t.studentRegNo||"—"}),e.jsx("span",{children:"•"}),e.jsx("span",{children:t.studentCity||"Barrackpore"}),t.studentPhone&&e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"•"}),e.jsxs("a",{href:`https://wa.me/${t.studentPhone.replace(/\D/g,"").length===10?`91${t.studentPhone.replace(/\D/g,"")}`:t.studentPhone.replace(/\D/g,"")}`,target:"_blank",rel:"noopener noreferrer",className:"text-emerald-400 hover:text-emerald-300 flex items-center gap-1",children:[e.jsx(Y,{className:"w-3 h-3"}),e.jsx("span",{children:t.studentPhone})]})]})]})]})]}),e.jsxs("div",{className:"flex items-center gap-4 self-end md:self-center",children:[e.jsxs("div",{className:"text-right",children:[e.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-semibold",children:"Total Dues"}),e.jsx("div",{className:`text-base font-black font-mono ${t.totalDue>0?"text-rose-400":"text-emerald-400"}`,children:t.totalDue>0?`₹${Number(t.totalDue).toLocaleString("en-IN")}/-`:"₹0 (Cleared)"}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Paid: ₹",Number(t.totalPaid||0).toLocaleString("en-IN")]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>vs(t),className:"px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/90 hover:bg-emerald-500 text-white transition flex items-center gap-1 shadow-sm cursor-pointer",title:"Send WhatsApp reminder for all courses",children:[e.jsx(Y,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:"hidden sm:inline",children:"WhatsApp"})]}),e.jsx("button",{type:"button",onClick:()=>js(t.studentId),className:"p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition cursor-pointer",title:s?"Collapse course details":"Expand course details",children:s?e.jsx(Ws,{className:"w-4 h-4"}):e.jsx(Vs,{className:"w-4 h-4"})})]})]})]}),s&&e.jsxs("div",{className:"p-3 border-t border-slate-800/80 bg-slate-950/40",children:[e.jsxs("div",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between",children:[e.jsxs("span",{children:["Enrolled Courses Breakdown (",t.courses.length,")"]}),e.jsx("span",{className:"text-[10px] text-slate-500 font-normal",children:"Click 'Pay Fee' to record payment for specific course"})]}),e.jsx("div",{className:"space-y-2",children:t.courses.map((a,o)=>e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs",children:[e.jsxs("div",{className:"flex items-start gap-2.5",children:[e.jsx("span",{className:"w-5 h-5 rounded-md bg-slate-800 text-slate-300 font-mono font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5",children:o+1}),e.jsxs("div",{children:[e.jsxs("div",{className:"font-bold text-white flex items-center gap-1.5",children:[e.jsx("span",{children:a.courseName}),a.courseCode&&e.jsxs("span",{className:"font-mono text-[10px] text-slate-400",children:["(",a.courseCode,")"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-0.5",children:[e.jsx("span",{className:`px-1.5 py-0.2 rounded text-[10px] font-semibold ${a.isMonthly?"bg-sky-500/15 text-sky-300 border border-sky-500/30":"bg-amber-500/15 text-amber-300 border border-amber-500/30"}`,children:a.isMonthly?`Monthly (₹${a.monthlyRate}/mo)`:`Lump sum Fee (₹${a.totalCourseFee||0})`}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:["Total Paid: ₹",Number(a.totalPaid||0).toLocaleString("en-IN")]}),e.jsx("span",{children:"•"}),e.jsx("span",{className:"text-slate-300 font-medium",children:a.status})]})]})]}),e.jsxs("div",{className:"flex items-center gap-3 self-end sm:self-center",children:[e.jsxs("div",{className:"text-right",children:[e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Due Amount"}),e.jsx("span",{className:`font-mono font-bold text-sm ${a.balanceDue>0?"text-rose-400":"text-emerald-400"}`,children:a.balanceDue>0?`₹${Number(a.balanceDue).toLocaleString("en-IN")}/-`:"Cleared ✓"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>Lt(a),className:"p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition cursor-pointer",title:`Send WhatsApp reminder for ${a.courseName}`,children:e.jsx(Y,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>It(a),className:"p-1.5 rounded-lg text-indigo-400 hover:bg-indigo-500/20 transition cursor-pointer",title:"View complete ledger for this course",children:e.jsx(Z,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>We({admissionId:a.admissionId,admissionNumber:a.admissionNo,studentName:t.studentName,courseName:a.courseName,admissionDate:a.admissionDate,completionDate:a.completionDate,courseStatusId:a.courseStatusId,courseStatusName:a.courseStatusName}),className:"p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer",title:"Mark Completed / Discontinued & Assign Closing Date",children:e.jsx(Ze,{className:"w-3.5 h-3.5"})}),e.jsxs("button",{type:"button",onClick:()=>Mt(a),className:"px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-1 shadow-sm cursor-pointer",title:"Record fee payment for this course",children:[e.jsx(_t,{className:"w-3 h-3"}),e.jsx("span",{children:"Pay Fee"})]})]})]})]},o))})]})]},t.studentId)}):he.length===0?e.jsxs("div",{className:"p-12 text-center text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800",children:[e.jsx(z,{className:"w-8 h-8 mx-auto text-slate-600 mb-2"}),e.jsx("p",{className:"text-sm",children:"No course enrollments match the current criteria."})]}):e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5 text-center",children:"#"}),e.jsx("th",{className:"p-2.5",children:"Student"}),e.jsx("th",{className:"p-2.5",children:"Course & Code"}),e.jsx("th",{className:"p-2.5",children:"Plan Type"}),e.jsx("th",{className:"p-2.5 text-right",children:"Agreed / Rate"}),e.jsx("th",{className:"p-2.5 text-right",children:"Paid to Date"}),e.jsx("th",{className:"p-2.5",children:"Clearance / Due Status"}),e.jsx("th",{className:"p-2.5 text-right",children:"Outstanding Due"}),e.jsx("th",{className:"p-2.5 text-center",children:"Actions"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60",children:he.map((t,s)=>e.jsxs("tr",{className:"hover:bg-slate-800/30 transition",children:[e.jsx("td",{className:"p-2.5 text-center text-slate-500 font-mono",children:s+1}),e.jsxs("td",{className:"p-2.5",children:[e.jsx("div",{className:"font-bold text-white",children:t.studentName}),e.jsx("div",{className:"font-mono text-[10px] text-slate-400",children:t.studentRegNo||"—"})]}),e.jsxs("td",{className:"p-2.5",children:[e.jsx("div",{className:"font-semibold text-slate-200",children:t.courseName}),t.courseCode&&e.jsx("div",{className:"font-mono text-[10px] text-slate-500",children:t.courseCode})]}),e.jsx("td",{className:"p-2.5",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-semibold ${t.isMonthly?"bg-sky-500/20 text-sky-300 border border-sky-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}`,children:t.feeMode})}),e.jsxs("td",{className:"p-2.5 text-right font-mono font-semibold text-slate-300",children:["₹",Number(t.agreedFee||0).toLocaleString("en-IN"),"/-"]}),e.jsxs("td",{className:"p-2.5 text-right font-mono font-semibold text-emerald-400",children:["₹",Number(t.totalPaid||0).toLocaleString("en-IN"),"/-"]}),e.jsx("td",{className:"p-2.5",children:e.jsx("span",{className:"text-[11px] text-slate-300",children:t.status})}),e.jsx("td",{className:"p-2.5 text-right font-mono font-bold",children:e.jsx("span",{className:t.balanceDue>0?"text-rose-400":"text-emerald-400",children:t.balanceDue>0?`₹${Number(t.balanceDue).toLocaleString("en-IN")}/-`:"₹0 (Cleared)"})}),e.jsx("td",{className:"p-2.5",children:e.jsxs("div",{className:"flex items-center justify-center gap-1",children:[e.jsx("button",{type:"button",onClick:()=>Lt(t),className:"p-1 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition cursor-pointer",title:"WhatsApp Reminder",children:e.jsx(Y,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>It(t),className:"p-1 rounded-lg text-indigo-400 hover:bg-indigo-500/20 transition cursor-pointer",title:"View Ledger",children:e.jsx(Z,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>We({admissionId:t.admissionId,admissionNumber:t.admissionNo,studentName:t.studentName,courseName:t.courseName,admissionDate:t.admissionDate,completionDate:t.completionDate,courseStatusId:t.courseStatusId,courseStatusName:t.courseStatusName}),className:"p-1 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer",title:"Mark Completed / Discontinued & Assign Closing Date",children:e.jsx(Ze,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>is({admissionId:t.admissionId,admissionNumber:t.admissionNo,studentId:t.studentId,courseId:t.courseId,courseFees:t.agreedFee,feeModesId:t.feeModesId,admissionDate:t.admissionDate,completionDate:t.completionDate,courseStatusId:t.courseStatusId,student:{id:t.studentId,studentName:t.studentName,registrationNumber:t.enrollmentNo},course:{id:t.courseId,courseName:t.courseName,courseCode:t.courseCode}}),className:"p-1 rounded-lg text-amber-400 hover:bg-amber-500/20 transition cursor-pointer",title:"Alter / Edit Course, Fees, Fee Mode, Admission Date or Status",children:e.jsx(qs,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>Mt(t),className:"px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer",title:"Record Fee Payment",children:"Pay"})]})})]},s))})]})})}),e.jsxs("div",{className:"border-t border-slate-800 pt-3 mt-3 flex items-center justify-between shrink-0 text-xs text-slate-400",children:[e.jsxs("div",{children:["Showing"," ",e.jsx("span",{className:"text-white font-bold",children:ue==="STUDENT"?ie.length:he.length})," ","records • Filtered Dues:"," ",e.jsxs("span",{className:"text-rose-400 font-mono font-bold",children:["₹",(ue==="STUDENT"?ie.reduce((t,s)=>t+Number(s.totalDue||0),0):he.reduce((t,s)=>t+Number(s.balanceDue||0),0)).toLocaleString("en-IN"),"/-"]})]}),e.jsx("button",{type:"button",onClick:()=>re(!1),className:"px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition cursor-pointer",children:"Close"})]})]})})]}),e.jsx(Fs,{isOpen:ss,onClose:()=>{jt(!1),yt(null)},admission:ts,onSuccess:cs}),e.jsx(_s,{isOpen:ns,onClose:()=>{wt(!1),vt(null)},admission:as,onSuccess:ds}),e.jsx(Rs,{isOpen:rs,onClose:()=>{St(!1),Ct(null)},receipt:os,onSuccess:ls})]})}export{ma as default};
