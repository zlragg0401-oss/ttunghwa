// ---- the year: 0 winter 1 spring 2 summer 3 autumn. sn now, sd days into it, sc how many times it has changed, sday the day it last did
export const SEAN=['겨울','봄','여름','가을'],SLEN=8;
const BSN=['초코붕어빵','딸기크림붕어빵','녹차붕어빵','고구마붕어빵'],FILN=['초코','딸기크림','녹차','고구마'];
export const FILC=['#5b3220','#ff7fa3','#7db53c','#e58a2a'];
// menu, ingredients, shop, regulars, save file and all money rules
export const PROD={
 bp:{n:'팥붕어빵',p:1000,d:1,st:'bp'},em:{n:'어묵',p:1000,d:1,st:'em'},tb:{n:'떡볶이',p:4000,d:2,st:'tb'},t1:{n:'계란토스트',p:3000,d:3,st:'ts'},
 km:{n:'김말이튀김',p:1200,d:4,st:'fr'},sd:{n:'순대',p:4000,d:5,st:'sd'},bc:{n:'슈크림붕어빵',p:1300,d:6,st:'bp'},t2:{n:'햄치즈토스트',p:4500,d:7,st:'ts'},
 sq:{n:'오징어튀김',p:1800,d:8,st:'fr'},tc:{n:'치즈떡볶이',p:5500,d:9,st:'tb'},
 // the filling changes with the season; on sale once the first season has turned
 bs:{get n(){return BSN[S.sn]},p:1500,d:1,st:'bp',se:1},
 // only in the hanok shop: pl = days after the move
 rb:{n:'라볶이',p:6000,d:2,st:'tb',pl:1},sw:{n:'새우튀김',p:2200,d:4,st:'fr',pl:3}};
export const PK=Object.keys(PROD);
export const ST_D={bp:1,em:1,tb:2,ts:3,fr:4,sd:5};
export const ST_N={bp:'붕어빵',em:'어묵',tb:'떡볶이',ts:'토스트',fr:'튀김',sd:'순대'};
// n name, c unit cost, d unlock day, base usual stock, cap storage
export const ING={
 bpb:{n:'반죽',c:150,d:1,base:26,cap:52},bean:{n:'팥',c:150,d:1,base:21,cap:48},em:{n:'어묵꼬치',c:300,d:1,base:21,cap:48},
 tteok:{n:'떡',c:1500,d:2,base:8,cap:20},sheet:{n:'납작어묵',c:800,d:2,base:8,cap:20},sauce:{n:'양념장',c:600,d:2,base:8,cap:20},
 bread:{n:'식빵',c:250,d:3,base:21,cap:48},egg:{n:'계란물',c:350,d:3,base:11,cap:24},cab:{n:'양배추',c:150,d:3,base:11,cap:24},
 kim:{n:'김말이',c:350,d:4,base:19,cap:40},sd:{n:'순대',c:2400,d:5,base:7,cap:16},cream:{n:'슈크림',c:220,d:6,base:16,cap:40},
 ham:{n:'햄',c:350,d:7,base:11,cap:24},cheese:{n:'치즈',c:400,d:7,base:11,cap:26},sq:{n:'오징어',c:500,d:8,base:16,cap:34},ram:{n:'라면사리',c:900,d:2,base:7,cap:16,pl:1},shr:{n:'새우',c:600,d:4,base:16,cap:34,pl:3},sea:{get n(){return FILN[S.sn]},c:260,d:1,base:16,cap:40,se:1}};
export const IK=Object.keys(ING);
export const FREE={stock:{n:'육수'},ketch:{n:'케첩'}};
export const SHOP=[
 {id:'mold',t:'k',ic:'bp',name:'잘 달궈진 무쇠틀',desc:'붕어빵이 25% 빨리 구워져요',price:20000},
 {id:'panbig',t:'k',ic:'tb',name:'깊은 떡볶이 판',desc:'한 번 끓이면 6접시가 나와요 (지금 4접시)',price:30000,day:2},
 {id:'fire',t:'k',ic:'t1',name:'센 불 철판',desc:'토스트와 떡볶이가 25% 빨리 익어요',price:35000,day:3},
 {id:'oil',t:'k',ic:'fry',name:'새 튀김 기름',desc:'튀김이 25% 빨리, 한 바구니에 6개까지',price:28000,day:4},
 {id:'knife',t:'k',ic:'knife',name:'잘 드는 칼',desc:'순대를 세 번만 썰면 돼요 (지금 다섯 번)',price:15000,day:5},
 {id:'timer',t:'k',ic:'timer',name:'주방 타이머',desc:'딱 좋은 초록 시간이 1.6배 길어져요',price:25000},
 {id:'fridge',t:'k',ic:'fridge',name:'업소용 냉장고',desc:'재료를 두 배까지 쌓아 둘 수 있어요',price:30000},
 {id:'lantern',t:'s',ic:'lantern',name:'분식 등불',desc:'처마에 등불이 걸려요. 손님이 25% 더 기다려요',price:28000},
 {id:'radio',t:'s',ic:'radio',name:'빨간 라디오',desc:'선반에 라디오를 놓아요. 손님이 15% 더 기다려요',price:22000},
 {id:'cat',t:'s',ic:'cat',name:'복고양이',desc:'선반 위에서 손을 흔들어요. 팁이 10% 늘어요',price:18000},
 {id:'plant',t:'s',ic:'plant',name:'초록 화분',desc:'가게가 화사해져요. 팁이 10% 늘어요',price:12000},
 {id:'board',t:'s',ic:'bag',name:'골목 입소문',desc:'손님이 15% 더 자주 와요',price:35000,day:3},
 {id:'card',t:'b',ic:'card',name:'카드 단말기',desc:'계산이 빨라져 팁이 10% 늘어요',price:20000},
 {id:'chili',t:'b',ic:'sauce',name:'비법 양념장',desc:'떡볶이와 순대를 700원 더 받아요',price:40000,day:5},
 {id:'bulk',t:'b',ic:'bread',name:'도매상 거래',desc:'모든 재료를 15% 싸게 사요',price:32000,day:3},
 {id:'phone',t:'b',ic:'bean',name:'아침 정기 배송',desc:'아침마다 재료를 기본량까지 채워 줘요 (재료값은 내요)',price:15000,day:3},
];
// things for the hanok shop
export const DEP=250000;
export const HOME=[
 {id:'screen',ic:'screen',name:'꽃 병풍',desc:'창가에 병풍을 세워요. 팁이 10% 늘어요',price:60000},
 {id:'cheong',ic:'cheong',name:'청사초롱',desc:'홀에 초롱을 달아요. 손님이 10% 더 기다려요',price:45000},
 {id:'moon',ic:'moon',name:'달항아리',desc:'조리대 옆에 놓아요. 손님이 10% 더 자주 와요',price:52000}];
export const STY={w:{n:'벽지',l:[{n:'하얀 한지',c:'#f7efdd',p:0},{n:'쪽빛 구름',c:'#9db9d2',p:18000},{n:'쑥색 대나무',c:'#b9cba6',p:18000},{n:'살구 매화',c:'#f6cdb0',p:18000}]},
 t:{n:'테이블',l:[{n:'참나무',c:'#c98d55',p:0},{n:'밝은 소나무',c:'#ecc78f',p:24000},{n:'검은 자개',c:'#33262a',p:36000}]},
 c:{n:'방석',l:[{n:'빨강',c:'#b8433a',p:0},{n:'남색',c:'#3a5688',p:9000},{n:'노랑',c:'#e8b03c',p:9000},{n:'연두',c:'#8fb45e',p:9000}]}};
// look: h hair, hc hair colour, t top, tc, x extra, xc, b bottom ('leg'|'skirt'), bc, sk skin, s size, f female, g glasses, w wrinkles
export const NPC=[
 {n:'수진 씨',fav:'tb',s:['회사 끝나고 떡볶이 한 접시가 제 낙이에요.','오늘 발표 잘 끝났어요! 축하 떡볶이예요.','팀장이 됐어요. 다음엔 팀원들 다 데리고 올게요!'],h:'bob',hc:'#3a2620',t:'coat',tc:'#c9a27a',x:['scarf'],xc:'#b5443c',f:1},
 {n:'민준이',fav:'km',s:['학원 가기 전에 김말이 하나만요!','중간고사 끝났어요. 오늘은 두 개 먹을래요.','대학 붙으면 제일 먼저 여기 올 거예요.'],h:'crop',hc:'#1f1a1a',t:'blazer',tc:'#2d3a56',x:['shirt','glasses'],sz:.97},
 {n:'순자 할머니',fav:'em',s:['어묵 국물이 우리 영감 끓여 주던 맛이야.','손주가 다음 주에 온다네. 같이 와야지.','여기 오면 마음이 따뜻해져. 고마워요, 사장님.'],h:'bun',hc:'#c4bfb9',t:'puffer',tc:'#8a5f97',x:['scarf'],xc:'#e6b85a',f:1,w:1,sz:.94},
 {n:'태호 씨',fav:'sd',s:['배달 사이사이 순대로 버텨요.','오늘 콜이 엄청 많았어요. 휴…','사장님 가게 배달은 제가 제일 빨리 해 드릴게요!'],h:'crop',hc:'#221c1a',t:'puffer',tc:'#2f3f4f',x:['helmet'],xc:'#48b9ae'},
 {n:'지은 씨',fav:'bp',s:['과제하다가 붕어빵 냄새 맡고 나왔어요.','교수님한테 칭찬받았어요! 오늘은 두 마리!','나중에 제 그림을 전시하면 사장님도 초대할게요.'],h:'long',hc:'#5b3a29',t:'hoodie',tc:'#e29aa9',x:['beanie'],xc:'#f3e6d2',f:1},
 {n:'김 사장님',fav:'sd',s:['옆 철물점이에요. 순대엔 소금 많이!','요즘 장사가 좀 되네. 같이 힘내요.','우리 가게 셔터 고장 나면 내가 고쳐 줄게.'],h:'side',hc:'#4a4340',t:'puffer',tc:'#56684a',x:['bcap'],xc:'#3c5a86',w:1},
 {n:'하린이',fav:'bp',s:['붕어빵 꼬리부터 먹는 거예요!','오늘 받아쓰기 백 점 맞았어요!','커서 사장님처럼 분식집 할래요.'],h:'twin',hc:'#4d3022',t:'puffer',tc:'#f0b63f',b:'skirt',bc:'#8a5a9c',x:['earmuff'],xc:'#ffd3dd',f:1,sz:.84},
 {n:'준호 씨',fav:'tb',s:['야근 전에 든든하게 먹고 갈게요.','드디어 프로젝트 끝났어요… 살 것 같아요.','회사 동기들이 여기 떡볶이 최고래요.'],h:'side',hc:'#2b2220',t:'coat',tc:'#46505e',x:['glasses']},
 {n:'세라 씨',fav:'sq',s:['합주 끝나면 오징어튀김이 당겨요.','이번 주말에 골목에서 버스킹해요!','첫 앨범 나오면 가게에서 틀어 주세요.'],h:'long',hc:'#8d3f52',t:'hoodie',tc:'#33333d',b:'skirt',bc:'#5a5a68',f:1},
 {n:'미숙 이모',fav:'sd',s:['건너편 꽃집이에요. 순대 포장이요.','오늘 꽃이 다 팔렸어! 기분 좋다.','가게 앞에 놓을 꽃, 내가 골라 줄게.'],h:'perm',hc:'#4a372f',t:'puffer',tc:'#b04a6d',f:1,w:1},
 {n:'영철 아저씨',fav:'em',s:['택시 하다 보면 국물이 그리워.','손님이 이 집 어묵 맛있다고 해서 왔지.','기사들 사이에 이 집 소문 다 났어.'],h:'crop',hc:'#5a5552',t:'puffer',tc:'#d98436',x:['scarf'],xc:'#5b7d9c',w:1},
 {n:'다은이',fav:'t1',s:['토스트 냄새에 끌려왔어요.','동아리 공연 보러 오세요!','친구들이 저 여기 단골인 거 부러워해요.'],h:'pony',hc:'#2a2024',t:'blazer',tc:'#6b3440',b:'skirt',bc:'#4a4552',x:['shirt'],f:1,sz:.97},
 {n:'유나 씨',fav:'em',s:['글이 막히면 어묵 국물 마시러 와요.','이 골목 이야기를 소설로 쓰고 있어요.','책에 이 가게가 나와요. 이름은 비밀!'],h:'bob',hc:'#201a20',t:'coat',tc:'#4d6b62',x:['beanie','glasses'],xc:'#c95f4a',f:1},
 {n:'박 할아버지',fav:'bp',s:['이 골목에서 오십 년 살았지.','옛날엔 붕어빵이 열 개에 백 원이었어.','이 가게가 골목을 다시 밝혀 줬어.'],h:'bald',hc:'#d6d2cc',t:'coat',tc:'#6f6a54',x:['glasses','scarf'],xc:'#8c4a42',w:1,sz:.96},
 {n:'소희 씨',fav:'t2',s:['이사 와서 처음 찾은 단골집이에요.','남편이랑 산책하다 들렀어요.','동네 엄마들한테 소문 다 냈어요!'],h:'pony',hc:'#6b4530',t:'coat',tc:'#dcd3c6',x:['scarf'],xc:'#7d9bb8',f:1},
 {n:'도윤이',fav:'km',s:['야구 연습 끝나고 배고파요!','오늘 첫 안타 쳤어요!!','시합 이기면 팀원들 다 데려올게요!'],h:'crop',hc:'#2c2220',t:'puffer',tc:'#3f79b8',x:['bcap'],xc:'#d8433a',sz:.84},
 {n:'덕수 아저씨',fav:'tb',s:['건너편 빵집이에요. 종일 빵만 봐서 매운 게 당기네.','새로 만든 식빵이 다 팔렸어! 오늘은 떡볶이로 자축이야.','우리 식빵으로 토스트 만들어 볼래요? 제일 좋은 걸로 줄게.']},
 {n:'보람 씨',fav:'t1',s:['밤 근무 가기 전에 든든하게 먹으려고요.','아기 환자가 오늘 퇴원했어요. 손 흔들어 줬어요!','힘든 날엔 여기 불빛부터 찾게 돼요. 고마워요, 사장님.'],f:1},
 {n:'건우 순경',fav:'sq',s:['순찰 중에 들렀습니다! 냄새가 수상하게 좋아서요.','잃어버린 강아지를 찾아 줬습니다. 꼬리를 막 흔들더라고요.','이 골목은 제가 지키겠습니다. 튀김은 사장님이 지켜 주세요!']},
 {n:'마르코 씨',fav:'bp',s:['붕어빵에 생선이 없어요! 정말 놀랐어요!','한국말 시험에 붙었어요. 여기서 연습한 덕분이에요.','여행이 끝났는데 집에 안 갔어요. 이 골목이 좋아서요.']},
 {n:'옥분 할머니',fav:'sd',s:['한복 짓는 집 할머니야. 순대 좀 곱게 썰어 줘요.','손녀가 내가 지은 한복 입고 시집갔어. 참 곱더라.','사장님 앞치마도 내가 하나 지어 줄게. 고운 색으로.'],f:1},
 {n:'시우',fav:'km',s:['태권도 끝나고 왔어요! 얍!','저 빨간 띠 땄어요! 발차기 보여 드릴까요?','검은 띠 따면 사장님 지켜 드릴게요!']},
];
// ---- how regulars talk: a grown up, t teenager, k child, o elder, m middle aged neighbour
export const TONE='atoaamkaammtaoakmaaaok';
const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-0xac00)%28?a:b);
const SAY={
 a:{first:['안녕하세요, 여기 처음 와 봐요.','지나가다 냄새에 끌려서 들어왔어요.','친구가 여기 맛있다고 해서 왔어요.'],bad:['지난번엔 급해서 그냥 갔어요. 오늘은 꼭 먹고 갈래요.'],last:[w=>`지난번에 먹은 ${w}, 자꾸 생각나서 또 왔어요.`,w=>`어제 꿈에 ${jo(w,'이','가')} 나왔어요. 진짜로요.`],fav:['사장님, 저 늘 먹던 걸로요!'],reg:['사장님, 오늘도 불 켜져 있어서 좋았어요.','여기 오면 하루가 끝난 것 같아요.','사장님 얼굴 보러 왔어요.']},
 t:{first:['우와, 여기 새로 생겼어요?','학교 애들이 여기 맛있대요!'],bad:['저번엔 학원 늦어서 뛰어갔어요. 오늘은 시간 많아요!'],last:[w=>`저번에 먹은 ${w} 또 먹고 싶어서 왔어요!`,w=>`수업 시간 내내 ${w} 생각만 했어요.`],fav:['사장님! 저 뭐 먹을지 아시죠?'],reg:['오늘도 왔어요! 저 출석 도장 찍어 주세요.','여기가 제일 편해요.']},
 k:{first:['안녕하세요! 여기 뭐 팔아요?','엄마가 여기서 먹어도 된대요!'],bad:['저번에 못 먹어서 속상했어요. 오늘은 기다릴 거예요!'],last:[w=>`저번에 ${w} 먹은 거 일기에 썼어요!`,w=>`${w} 또 주세요! 진짜 맛있었어요!`],fav:['저 알죠? 맨날 먹는 거 주세요!'],reg:['사장님! 저 왔어요!','뛰어왔어요! 안 늦었죠?']},
 o:{first:['여기 분식집이 생겼네. 어디 맛 좀 볼까.'],bad:['저번엔 다리가 아파서 먼저 갔어. 오늘은 천천히 줘.'],last:[w=>`저번에 먹은 ${w}, 속이 참 편하더라고.`,w=>`${jo(w,'이','가')} 생각나서 나왔지.`],fav:['사장님, 나 늘 먹던 거 알지?'],reg:['사장님도 챙겨 먹으면서 일해요.','불 켜진 거 보고 왔어.']},
 m:{first:['새로 온 사장님이구나. 반가워요!'],bad:['저번엔 일하다 말고 와서 먼저 갔지. 오늘은 든든히 먹고 가려고.'],last:[w=>`저번에 먹은 ${w}, 그거 진짜 잘하더라.`,w=>`점심부터 ${w} 생각이 나더라고.`],fav:['늘 먹던 걸로 부탁해요, 사장님!'],reg:['장사 잘되네! 보기 좋아.','이 앞을 지나면 꼭 들르게 된다니까.']}};
// the set holds something this person loves
const SETF={a:(w,f)=>`‘${w}’에 제가 좋아하는 ${jo(f,'이','가')} 들어 있네요! 그거 주세요.`,t:(w,f)=>`헐, ‘${w}’에 ${f} 들어 있어요? 저 그거요!`,k:(w,f)=>`${f} 들어 있는 거 주세요! 깃발도요!`,o:(w,f)=>`내가 좋아하는 ${jo(f,'이','가')} 들었구먼. ‘${w}’ 하나 줘요.`,m:(w,f)=>`‘${w}’에 ${f}까지? 이건 나를 위한 메뉴네!`};
const SETS={a:[w=>`‘${w}’요? 이름이 마음에 들어요. 그거 주세요.`,w=>`밖에서 ‘${w}’ 보고 들어왔어요.`,w=>`‘${w}’, 친구한테도 말해 줬어요.`],t:[w=>`‘${w}’ 이름 진짜 귀여워요! 저 이거요!`,w=>`요즘 애들이 ‘${w}’ 얘기만 해요!`,w=>`‘${w}’ 또 생각나서 왔어요!`],k:[w=>`‘${w}’${jo(w,'이','가').slice(-1)} 뭐예요? 저 이거 먹을래요!`,w=>`깃발 있는 거 주세요! ‘${w}’요!`,w=>`저번에 받은 깃발 아직 갖고 있어요!`],o:[w=>`‘${w}’? 이름이 정겹네. 그걸로 줘요.`,w=>`깃발 꽂힌 게 뭔가 했더니, 이거였구먼.`,w=>`‘${w}’ 그거 또 먹고 싶더라고.`],m:[w=>`‘${w}’? 사장님이 지었어요? 센스 있네!`,w=>`오늘은 ‘${w}’ 한번 먹어 볼까.`,w=>`‘${w}’, 그거 우리 집에서도 인기야.`]};
const NOFAV={a:w=>`오늘은 ${jo(w,'이','가')} 없네요. 괜찮아요, 다른 것도 좋아해요.`,t:w=>`오늘 ${w} 없어요? 그럼 다른 거 먹을게요!`,k:w=>`${w} 없어요? 그럼 딴 거 주세요!`,o:w=>`오늘은 ${jo(w,'이','가')} 없구먼. 그럼 다른 걸로 줘요.`,m:w=>`오늘은 ${w} 쉬는 날이구나. 다른 거 먹지 뭐.`};
// a word about the weather
const WX=[{a:'날이 춥죠? 여기 들어오니까 살 것 같아요.',t:'손 시려요! 빨리 먹고 싶어요!',k:'눈사람 만들고 왔어요!',o:'날이 춥네. 사장님도 따뜻하게 입어요.',m:'바람이 차네. 따뜻한 게 최고지.'},
 {a:'꽃잎이 여기까지 날아왔어요.',t:'오늘 날씨 진짜 좋아요. 놀고 싶어요!',k:'꽃잎 잡았어요! 소원도 빌었어요!',o:'꽃이 피니 걸음이 가벼워.',m:'봄이라 그런가, 입맛이 도네.'},
 {a:'밖은 찜통이에요. 그래도 분식은 못 참죠.',t:'더워도 분식은 못 끊어요!',k:'매미 소리 들었어요! 맴맴!',o:'더운데 불 앞에서 고생이 많네.',m:'이열치열이지. 뜨끈한 걸로 부탁해요.'},
 {a:'바람이 선선해서 걸어왔어요.',t:'하늘이 높으면 배도 고파요!',k:'제일 예쁜 낙엽 주워 왔어요!',o:'낙엽 밟는 소리가 좋더라고.',m:'가을이라 뭘 먹어도 맛있어.'}];
// the first year of everyone's life in the alley: spring, summer, autumn, winter
const YEAR=[
 ['점심시간에 벚꽃 보고 왔어요. 사진 보여 드릴까요?','여름휴가 신청했어요! 그래도 떡볶이는 못 참죠.','요즘 저녁 산책을 시작했어요. 도착지는 늘 여기예요.','올해도 여기서 한 해를 마무리하네요.'],
 [['저도 이제 수험생이에요… 김말이가 제 힘이에요.','저 대학생 됐어요! 교복이 편해서 아직도 입어요.'],['독서실 에어컨이 너무 세요. 여기가 좋아요.','대학 첫 방학이에요! 아르바이트도 구했어요.'],['시험이 얼마 안 남았어요. 응원해 주세요!','축제 때 분식 부스 해요. 비법 좀 알려 주세요!'],['시험 끝났어요! 이제 기다리는 일만 남았어요.','곧 후배가 생긴대요. 제가 선배라니!']],
 ['마당에 심은 상추가 올라왔어. 좀 갖다줄까?','더워도 국물은 뜨거워야 맛이지.','손주가 그림을 그려 줬어. 이 가게도 있더라고.','김장했어. 한 포기 가져왔으니 먹어 봐요.'],
 ['벚꽃 길로 배달 가면 기분이 좋아요.','비 오는 날엔 콜이 두 배예요. 우비도 새로 샀어요.','돈 모아서 오토바이 바꿨어요! 조용하죠?','눈길은 천천히 다녀요. 사장님이 걱정하실까 봐요.'],
 ['졸업 작품 주제 정했어요. 이 골목이에요!','밤새 작업 중이에요. 붕어빵이 아침이자 저녁이에요.','졸업 전시회 열었어요! 사장님 가게 그림이 제일 인기였어요.','디자인 회사에 붙었어요! 첫 월급 타면 제가 쏠게요.'],
 ['셔터에 페인트 새로 칠했어. 봄이잖아.','선풍기 수리만 하루에 열 대야. 그래도 고맙지.','아들이 가게 일을 배우겠다네. 허허.','보일러 고쳐 달라는 집이 줄을 섰어.'],
 ['저 새 학년 됐어요! 짝꿍도 생겼어요!','수영 배워요! 이제 물에 뜰 수 있어요!','운동회에서 달리기 일 등 했어요!','키가 이만큼 컸어요! 조리대가 다 보여요!'],
 ['운동 시작했어요. 떡볶이는 운동의 보상이에요.','이번 여름엔 야근 안 하기로 했어요. 오늘은 성공!','소개팅했어요. 그분도 떡볶이를 좋아한대요.','그분이랑 잘 만나고 있어요. 다음에 같이 올게요.'],
 ['꽃 필 때 하는 버스킹이 제일 좋아요.','여름 축제 무대에 서요! 조금 떨려요.','가을이라 느린 노래를 쓰고 있어요.','눈 오는 날 합주하면 소리가 달라요. 진짜예요.'],
 ['요즘 꽃집이 제일 바빠. 그래도 순대는 먹어야지.','수국이 참 예쁘게 피었어. 지나가다 봐요.','국화 들여놨어. 향이 여기까지 오지?','겨울엔 꽃이 귀해서 더 예뻐 보여.'],
 ['벚꽃 구경 손님이 많아서 하루 종일 달렸어.','에어컨을 틀어도 등에 땀이 나. 국물이 보약이야.','단풍 보러 산까지 손님 모셨지. 나도 구경 잘했네.','딸이 장갑을 사 줬어. 따뜻하더라고.'],
 ['동아리 신입생이 열 명이나 왔어요!','여름방학 공연 연습해요. 배고파 죽겠어요!','공연 끝났어요! 다들 울었어요. 저도요.','저 이제 동아리 부장이에요. 대단하죠?'],
 ['창문 열고 글 쓰기 좋은 날씨예요.','빗소리 들으면서 쓰면 잘 써져요.','이 골목의 가을도 글로 남기려고요.','여긴 계절이 바뀌어도 그대로라 좋아요.'],
 ['저 벚나무, 내가 젊을 때 심은 거야.','옛날엔 이 앞 냇가에서 멱을 감았지.','낙엽 쓸다 보면 하루가 가. 그래도 좋아.','올겨울은 덜 춥네. 이 집 덕분인가.'],
 ['저… 아기가 생겼어요! 사장님께 제일 먼저 말해요.','배가 제법 나왔죠? 아기도 토스트를 좋아하나 봐요.','다음 달이면 아기를 만나요. 두근두근해요.','아기 이름은 봄이예요. 봄에 처음 알았거든요.'],
 ['새 글러브 샀어요! 길들이는 중이에요.','여름 대회 나가요! 저 까맣게 탔죠?','우리 팀 준우승했어요! 진짜 아깝죠?','겨울엔 실내에서 연습해요. 내년엔 우승할 거예요!'],
 ['딸기 케이크 철이야. 가게가 온통 빨개.','더워서 오븐 앞이 사우나야. 그래도 빵은 구워야지.','밤식빵 냄새가 여기까지 오지? 하나 가져왔어.','눈사람 모양 빵을 구웠더니 애들이 줄을 서네.'],
 ['환자분들이랑 창밖 벚꽃 구경했어요.','여름엔 물 많이 드세요, 사장님. 이건 잔소리예요!','독감 주사 맞으셨어요? 저는 벌써 맞았어요.','병원 트리에 다들 소원을 적었어요. 저도요.'],
 ['꽃놀이 길 안내만 백 번 했습니다. 목이 쉬었어요.','자전거로 순찰합니다! 언덕에선 조금 후회합니다.','낙엽 길이 미끄럽습니다. 천천히 오십시오!','눈길에 넘어진 분은 없었습니다. 오늘도 평화롭습니다.'],
 ['벚꽃을 처음 봤어요. 사진을 이백 장 찍었어요!','빙수를 배웠어요. 머리가 아플 때까지 먹었어요.','등산했어요! 산 위에서 다들 김밥을 나눠 줬어요.','고향에 눈 사진을 보냈어요. 엄마가 놀러 온대요!'],
 ['꽃색 비단을 새로 들였어. 눈이 다 호강해.','모시옷은 여름에 입어야 제맛이지.','명절 앞두고 바느질이 바빠. 그래도 신나.','솜저고리가 제일 따뜻해. 하나 지어 줄까?'],
 ['새 도복 샀어요! 아직 소매가 길어요.','여름 특훈 했어요! 발차기 백 번 했어요!','시범단에 뽑혔어요! 송판도 깼어요!','눈밭에서 품새 했어요! 안 추웠어요!']];
export const news_=(ni,sc)=>{const l=YEAR[ni]?.[sc-1];return Array.isArray(l)?l[S.pr[ni]?1:0]:l};
// what somebody has to tell this season, once
export const untoldYear=ni=>S.sc>0&&S.sea[ni]!==S.sc&&(S.hearts[ni]||0)>=2?news_(ni,S.sc):null;
// regulars whose last story comes true. k: how it happens
export const PROM={0:{k:'team',n:'팀 회식 사진',w:'팀원들을 다 데리고 온대요'},1:{k:'pass',n:'민준이의 합격증',w:'합격하면 제일 먼저 온대요'},8:{k:'song',n:'세라 씨의 첫 앨범',w:'앨범이 나오면 가게에서 틀어 달래요'},12:{k:'book',n:'유나 씨의 소설',w:'책에 이 가게가 나온대요'}};
const POST={0:['팀원들이 회식 또 언제 하냐고 자꾸 물어봐요.','벽에 걸린 사진 볼 때마다 웃음이 나요.'],1:['학교 앞 분식집도 가 봤는데 여기 김말이가 최고예요.','저 합격증 아직 걸려 있네요. 헤헤.'],8:['오늘도 제 노래 나와요? 아직도 떨려요.','다음 앨범에도 이 골목 이야기가 들어가요.'],12:['요즘 두 번째 책을 써요. 또 이 자리에서요.','독자 한 분이 이 가게를 찾고 있대요. 비밀이에요!']};
export const TH_=[1,5,9];
// what someone says when they sit down, or nothing
export function hello(ni,q,set){const T=SAY[TONE[ni]],m=S.mem[ni],h=S.hearts[ni]||0,p=a=>a[R()*a.length|0];if(!S.met[ni]&&!m&&!h)return p(T.first);if(m?.bad)return p(T.bad);if(set?.q[NPC[ni].fav]&&S.mem[ni]?.s!==set.nm&&R()<.75)return SETF[TONE[ni]](set.nm,PROD[NPC[ni].fav].n);if(set&&R()<.6)return SETS[TONE[ni]][R()*2|0](set.nm);if(h>=3&&open(NPC[ni].fav)&&S.off[NPC[ni].fav]&&R()<.4)return NOFAV[TONE[ni]](PROD[NPC[ni].fav].n);if(h>=1&&R()<.22)return WX[S.sn][TONE[ni]];if(R()>.5)return null;if(m?.s&&S.sets.some(x=>x.nm===m.s)&&R()<.5)return SETS[TONE[ni]][2](m.s);
 if(S.pr[ni]&&R()<.6)return p(POST[ni]);if(h>=3&&q[NPC[ni].fav]&&R()<.6)return p(T.fav);if(m?.k&&PROD[m.k]&&!(PROD[m.k].se&&m.d<S.sday)&&R()<.6)return p(T.last)(PROD[m.k].n);return h>=3?p(T.reg):null}
// the next story this person is ready to tell
export const untold=ni=>{const t=S.told[ni]||0;return t<3&&(S.hearts[ni]||0)>=TH_[t]?t:-1};
export const due=ni=>PROM[ni]&&S.told[ni]===3&&!S.pr[ni]&&S.day>=(S.prd[ni]||0);
export const passage=()=>{const top=Object.entries(S.cook).filter(([k])=>PROD[k]).sort((a,b)=>b[1]-a[1])[0]||['bp',1];return[`골목 끝에는 저녁마다 불을 켜는 분식집이 있다. 문을 연 지 ${S.day-1}일. 그동안 그 작은 불빛 앞에 손님이 ${won(Math.max(S.served,1))}번이나 섰다.`,
 '누군가는 발표를 마치고 왔고, 누군가는 시험을 마치고 왔고, 누군가는 그냥 배가 고파서 왔다. 사장님은 이유를 묻지 않았다. 다만 국물을 조금 더 떠 주었다.',
 `그 집에서 가장 많이 나간 음식은 ${jo(PROD[top[0]].n,'이었다','였다')}. 벌써 ${won(top[1])}번째였지만, 받아 든 사람에게는 언제나 오늘 처음 만든 한 그릇이었다.`,
 ...(S.place?['포장마차가 한옥으로 이사하던 날에는 단골들이 상자를 하나씩 들었다. 짐은 가벼웠고, 다들 조금씩 웃고 있었다.']:[]),
 '나는 이 가게의 이름을 적지 않기로 했다. 대신 한 줄만 남긴다. 나는 그 불빛 덕분에 이 소설을 끝까지 썼다.']};
export const LV=[[0,'골목 분식'],[14,'동네 맛집'],[36,'소문난 맛집'],[70,'줄 서는 집'],[115,'전설의 분식집']];
const by=a=>a[S.sn];
// snow is the weather of the season. h: the short name in the long opening
export const EV={
 snow:{get n(){return by(['함박눈 내리는 날','꽃비 내리는 날','장맛비 오는 날','단풍이 한창인 날'])},get h(){return by(['함박눈','꽃비','장맛비','단풍 바람'])},get d(){return by(['따끈한 어묵과 붕어빵','소풍 가는 토스트와 제철 붕어빵','비 오는 날엔 튀김과 떡볶이','붕어빵과 어묵'])+' 주문이 많아져요. 손님도 더 느긋해요.'}},
 school:{get n(){return by(['겨울방학식 날','새 학기 첫날','여름방학식 날','가을 운동회 날'])},h:'학원 끝나는 시간',d:'하교 시간에 학생 손님이 한꺼번에 몰려와요.'},
 fest:{get n(){return by(['골목 눈꽃 축제','골목 벚꽃 축제','여름밤 야시장','골목 가을 잔치'])},get h(){return by(['눈꽃 축제','벚꽃 축제','여름밤 야시장','가을 잔치'])},d:'손님이 많아지고, 모든 메뉴를 20% 더 받아요.'},
 critic:{n:'맛 평론가의 방문',h:'맛 평론가의 방문',d:'오늘 손님 중에 평론가가 있어요. 전부 완벽하게 내면 10,000원!'}};
const KEY='ttunghwa-3d-v2';
const fresh=()=>({v:1,day:1,money:5000,up:{},hearts:{},inv:{bpb:26,bean:21,em:21},long:1,met:{},cook:{},total:0,served:0,best:{},rep:0,place:0,mv:0,mvd:0,dep:0,sty:{w:0,t:0,c:0},own:{},dl:0,dlo:1,dr:[0,0],told:{},mem:{},prd:{},pr:{},tm:0,tune:0,photo:'',off:{},star:'',sets:[],bd:0,rec:{},pd:0,pend:0,pendr:0,sn:0,sd:0,sc:0,sv:0,sday:0,sea:{},mid:null,al:{},alo:{},alb:0,yd:0,yn:0,f2:0,fn:0,fd:0,fpic:'',ease:'easy',seen:{},snd:{m:1,s:1},gfx:0});
export let S=fresh();
// three shops can be kept side by side; the first place is the one from before there were several
const SL_=i=>i?KEY+'-'+(i+1):KEY,read=i=>{try{const s=JSON.parse(localStorage.getItem(SL_(i)));return s&&s.day&&(s.day>1||s.total>0||s.place||s.mid)?s:null}catch(e){return null}};
export let slot=0;try{slot=Math.min(2,Math.max(0,+localStorage.getItem(KEY+'-at')||0))}catch(e){}
const seat=i=>{slot=i;try{localStorage.setItem(KEY+'-at',i)}catch(e){}};
export const saves=()=>[0,1,2].map(read);
// go to another shop; sound and picture settings stay as they are on this device
export function use(i){const k={snd:S.snd,gfx:S.gfx};seat(i);S=fresh();load();Object.assign(S,k);storeSet();return S}
export function wipe(i){try{localStorage.removeItem(SL_(i))}catch(e){}}
export function load(){try{const s=JSON.parse(localStorage.getItem(SL_(slot)));if(s&&s.day){if(!s.long){for(const k in s.inv)s.inv[k]=Math.ceil(s.inv[k]*1.3);s.long=1}if(s.sn==null&&s.day>5)s.sd=SLEN-2;S=Object.assign(fresh(),s);if(S.pend&&!S.mid){S.rep+=S.pendr||0;pass(S.pend)}}}catch(e){}return S}
// n days go by. pd is the day before, so that dishes from every day in between count as new
export function pass(n){S.pd=S.day;S.day+=n;S.pend=S.pendr=0;S.sd+=n;if(S.sd>=SLEN){S.sn=(S.sn+1)%4;S.sd=0;S.sc++;S.sday=S.day;S.inv.sea=ING.sea.base}}
export const runDays=(t,served)=>served<5?0:Math.min(4,1+(t/240|0));
export function store(){try{localStorage.setItem(SL_(slot),JSON.stringify(S))}catch(e){}}
// settings changed in the middle of a day: keep the money and stock that were saved in the morning
export function storeSet(){try{const s=JSON.parse(localStorage.getItem(SL_(slot)))||fresh();for(const k of['snd','gfx','ease','tune'])s[k]=S[k];localStorage.setItem(SL_(slot),JSON.stringify(s))}catch(e){}}
// neighbours help out when the till is empty, so that a bad day never ends the game
export function help(){if(S.money>=3000)return 0;S.money=3000;for(const k of IK)if(openIng(k))S.inv[k]=Math.max(inv(k),Math.ceil(ING[k].base*.5));return 1}
export function reset(i=slot){seat(i);const k={snd:S.snd,gfx:S.gfx,ease:S.ease};S=Object.assign(fresh(),k);store();return S}
const at=o=>o.se?S.sc>0:o.pl?S.place&&S.day>=Math.max(o.d,S.mvd+o.pl-1):S.day>=o.d;
export const open=k=>!!at(PROD[k]);
// today's board: the player leaves dishes off, marks one, and adds sets of their own
export const onb=k=>open(k)&&!S.off[k];
export const setOk=s=>Object.keys(s.q).every(onb);
export const setPrice=q=>Object.entries(q).reduce((a,[k,n])=>a+n*price(k),0);
export const starQ=()=>{const s=S.sets.find(s=>s.id===S.star);return s?setOk(s)?s.q:null:S.star&&onb(S.star)?{[S.star]:1}:null};
// a whole order: sometimes one of the sets, otherwise single dishes
export function order(ev,npc){const l=S.sets.filter(setOk);if(l.length){const me=npc&&l.find(s=>s.q[npc.fav]),st=l.find(s=>s.id===S.star);let s=null;if(st&&R()<.42)s=st;else if(me&&R()<.3)s=me;else if(R()<.12+.06*l.length)s=l[R()*l.length|0];if(s)return{q:{...s.q},set:s}}return{q:genOrder(ev,npc)}}
export const setNames=()=>[...[['눈 오는 날 세트','첫눈 세트'],['벚꽃 소풍 세트','봄바람 세트'],['장마철 세트','여름밤 세트'],['단풍 세트','가을 산책 세트']][S.sn],...SETN];
// part-timers of the hanok shop: what each does, what it costs to take them on, then to teach them twice
export const ALBA={bp:{n:'붕어빵 담당',ic:'bp',p:150000},em:{n:'어묵 담당',ic:'em',p:120000},tb:{n:'떡볶이 담당',ic:'tb',p:180000},ts:{n:'토스트 담당',ic:'t1',p:180000},fr:{n:'튀김 담당',ic:'fry',p:150000},sd:{n:'순대 담당',ic:'sd',p:150000},hand:{n:'서빙 담당',ic:'bag',p:200000}},ALMAX=2;
export const alCost=r=>ALBA[r].p*[1,2,4][S.al[r]||0];
// pay goes by what they sell: about what is left after the ingredients, so a shop left to them only breaks even
export const CUT=.5,CUTH=.15;
export const alOn=()=>Object.keys(ALBA).filter(r=>S.al[r]&&S.alo[r]).slice(0,ALMAX);
export const SETN=['골목 한 상','뜨끈바삭 세트','야근 퇴치 세트','오늘도 수고했어','엄마 몰래 세트','둘이서 하나','배고픈 고양이','든든한 저녁','비밀 레시피','기분 좋은 날'];
export const openIng=k=>!!at(ING[k]);
export const isNew=k=>{const p=PROD[k],d=p.se?S.sday:p.pl?Math.max(p.d,S.mvd+p.pl-1):p.d;return open(k)&&d>(S.pd||S.day-1)};
export const inv=k=>k in FREE?99:(S.inv[k]||0);
export const cap=k=>ING[k].cap*(S.up.fridge?2:1);
export const cost=k=>Math.round(ING[k].c*(S.up.bulk?.85:1)/10)*10;
export const price=(k,ev)=>Math.round((PROD[k].p+(S.up.chili&&['tb','tc','rb','sd'].includes(k)?700:0))*(ev==='fest'?1.2:1)/100)*100;
const USE={sea:['bs'],bpb:['bp','bc','bs'],bean:['bp'],tteok:['tb','tc','rb'],sheet:['tb','tc','rb'],sauce:['tb','tc','rb'],bread:['t1','t2'],egg:['t1','t2'],cab:['t1','t2'],kim:['km'],cream:['bc'],ham:['t2'],cheese:['t2','tc'],ram:['rb'],shr:['sw']};
export const used=k=>(USE[k]||[k]).some(onb);
export const need=k=>used(k)?Math.max(0,ING[k].base-inv(k)):0;
export function buy(k,n){const c=cost(k),m=Math.max(0,Math.min(n,cap(k)-inv(k),Math.floor(S.money/c)));S.money-=m*c;S.inv[k]=inv(k)+m;return m}
export function gifts(){const g=[];for(const k of IK)if(openIng(k)&&S.inv[k]==null){S.inv[k]=Math.round(ING[k].base*.9);g.push(k)}return g}
// the people of the title scene: the best friends of the shop first
export const crowd=()=>[...new Set([...Object.entries(S.hearts).filter(([i,h])=>h>0&&NPC[i]).sort((a,b)=>b[1]-a[1]).map(([i])=>NPC[i].n),'수진 씨','하린이','김 사장님','민준이','순자 할머니','다은이','박 할아버지','준호 씨'])];
export const lvl=()=>{let i=0;LV.forEach((l,j)=>{if(S.rep>=l[0])i=j});return i};
export const fee=d=>d<2?0:Math.min(8000,1500+500*(d-2))+(S.place?4000:0);
// tables out in the alley: what they cost, and whether they are there
export const YDP=1500000,F2P=3000000;const yd=()=>S.place&&S.yd?S.f2?2:1:0;
export function rules(){const e=S.ease==='easy',k=Math.min(1,(S.day-1)/8),u=S.up;
 return {len:e?200:225,pat:(e?95:68)*(u.lantern?1.25:1)*(u.radio?1.15:1)*(S.place?1.12:1)*(S.place&&u.cheong?1.1:1),gap:((e?15:11)-(e?4.5:4)*k)/(u.board?1.15:1)/(S.place&&e?1.12:1)/(S.place&&u.moon?1.1:1)/[1,1.12,1.22][yd()],max:Math.min(5,Math.round((e?2.4:3)+k*2.2))+(S.place&&!e?1:0)+yd(),dlv:e?[.12,.38,.62]:[.12,.38,.62],eta:e?95:75,late:e?120:95,tip:1+.1*['cat','plant','card',...(S.place?['screen']:[])].filter(x=>u[x]).length+.05*lvl()}}
// ---- open until three guests have left hungry. One hour in the shop lasts HOUR seconds, the last of them quiet
export const HOUR=95,CALM=17;
const HEV=[null,'school','critic','snow','fest',null];
export const hourEv=h=>HEV[h%6];
export const hourN=h=>{const t=(17+h)%24,n=(t+11)%12+1;return(!t?'밤 ':t<5?'새벽 ':t<11?'아침 ':t<17?'낮 ':t<20?'저녁 ':'밤 ')+n+'시'};
export function hourRules(h){const e=S.ease==='easy',r=rules();return{...r,len:1e9,gap:Math.max(e?5.6:4.2,(e?12.5:10.8)*Math.pow(e?.935:.915,h))/(S.up.board?1.08:1),pat:r.pat*Math.max(.5,1.12*Math.pow(e?.968:.953,h)),max:Math.min((S.place?6:5)+yd(),(3+h*.5)|0)}}
export const recKey=()=>S.ease==='busy'?'busy':'easy';
const R=Math.random;
export function genOrder(ev,npc){
 const pool=PK.filter(onb);let n=1+(R()<(S.day>1?.5:.3)?1:0)+(S.day>4&&R()<.22?1:0);const ks=[];
 if(npc&&onb(npc.fav)&&R()<.5)ks.push(npc.fav);if(PROD[S.star]&&onb(S.star)&&!ks.includes(S.star)&&R()<.38)ks.unshift(S.star);
 let g=0;while(ks.length<Math.min(n,pool.length)&&g++<40){let k=pool[R()*pool.length|0];if(ev==='snow'&&R()<.45){const w=[['em','bp','bc','bs'],['t1','t2','bs'],['km','sq','sw','tb'],['bp','bs','em']][S.sn].filter(onb);if(w.length)k=w[R()*w.length|0]}if(!ks.includes(k))ks.push(k)}
 const big={bp:3,bc:3,bs:3,em:3,km:3,sq:2,sw:2};const q={};for(const k of ks)q[k]=1+(big[k]?R()*(ks.length>1?big[k]-1:big[k])|0:0);return q}
// delivery app, only in the hanok shop: one order at a time, a little larger than what one guest eats
export const dlvOn=()=>!!(S.place&&S.dl&&S.dlo);
export function genDelivery(ev){let q=null;for(let i=0;i<8;i++){q=genOrder(ev);if(Object.keys(q).length>1)break}return q}
export const drate=()=>S.dr[0]?S.dr[1]/S.dr[0]:0;
export const WHERE=['꽃집 2층','별빛카페','책방','문구점 옆집','언덕길 작업실','미용실','골목 끝 파란 대문','학원 3층','빵집 옆 사무실','놀이터 앞집'];
const RV={bp:'붕어빵이 아직도 바삭해요!',bc:'슈크림이 가득 들었어요!',bs:'제철 붕어빵, 이 맛에 계절을 기다려요!',em:'국물까지 따끈하게 왔어요!',tb:'떡이 쫄깃하고 딱 제 입맛이에요!',tc:'치즈가 쭉 늘어나요!',rb:'면이 하나도 안 불었어요!',t1:'토스트가 폭신해요!',t2:'햄이랑 치즈가 듬뿍이에요!',km:'김말이가 겉은 바삭, 속은 촉촉!',sq:'오징어튀김이 진짜 통통해요!',sw:'새우튀김 또 시킬래요!',sd:'순대가 야들야들해요!'};
// seconds the rider may wait before a star is lost, then the next, then the next
export const LATE=[12,45,80];
export const dstar=(q,late)=>Math.max(2,(q>=.95?5:q>=.5?4:3)-LATE.filter(x=>late>x).length);
export function review(q,st,late=0){if(st<5&&late>LATE[0])return late>LATE[1]?['많이 기다렸지만 맛은 있었어요.','배가 너무 고팠어요. 다음엔 조금 더 빨리요!'][R()*2|0]:['조금 늦었지만 맛있어요!','기다린 보람이 있네요.'][R()*2|0];const k=Object.keys(q)[R()*Object.keys(q).length|0];return st===5?RV[k]:st===4?['맛있게 잘 먹었어요!','다음에도 시킬게요.','따뜻하게 잘 왔어요.'][R()*3|0]:['다음엔 조금 더 잘 익혀 주세요.','맛이 살짝 아쉬웠어요.'][R()*2|0]}
export const value=(q,ev)=>Object.entries(q).reduce((a,[k,n])=>a+n*price(k,ev),0);
export function goals(){const r=rules();let v=0;for(let i=0;i<300;i++)v+=value(order().q);v/=300;const est=v*(r.len/r.gap+1.5)*(S.place?(S.ease==='busy'?.85:.88):1);return(S.ease==='busy'?[.25,.45,.66]:[.33,.62,.9]).map(f=>Math.max(1000,Math.round(est*f/1000)*1000))}
export function missions(){const pool=[];const o=PK.filter(onb);
 pool.push({t:'serve',n:6+Math.min(9,S.day),d:n=>`손님 ${n}명 대접하기`},{t:'perfect',n:4+Math.min(9,S.day),d:n=>`딱 좋은 음식 ${n}개 만들기`},{t:'combo',n:3+Math.min(4,S.day>>1),d:n=>`${n}번 연속으로 빠르게 내주기`},{t:'noleft',n:1,d:()=>'그냥 돌아가는 손님 없이 마치기'},{t:'noburn',n:1,d:()=>'음식 하나도 안 태우기'});if(dlvOn())pool.push({t:'dlv',n:2,d:n=>`배달 ${n}건 보내기`});
 const k=o[R()*o.length|0];pool.push({t:'sell',k,n:({bp:6,em:6,bc:5,bs:4,km:5,sq:4,sw:4}[k]||3),d:n=>`${PROD[k].n} ${n}개 팔기`});
 return pool.sort(()=>R()-.5).slice(0,3).map(m=>({...m,txt:m.d(m.n),c:0,r:1500+S.day*250}))}
export const won=n=>Math.round(n).toLocaleString('ko-KR');
