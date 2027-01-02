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
export const STS=['bp','em','tb','ts','fr','sd'];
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
 {id:'mold',t:'k',ic:'bp',name:'잘 달궈진 무쇠틀',desc:'붕어빵이 25% 빨리 구워져요',price:35000},
 {id:'panbig',t:'k',ic:'tb',name:'깊은 떡볶이 판',desc:'한 번 끓이면 6접시가 나와요 (지금 4접시)',price:85000,nd:'tb'},
 {id:'fire',t:'k',ic:'t1',name:'센 불 철판',desc:'토스트와 떡볶이가 25% 빨리 익어요',price:95000,nd:'tb'},
 {id:'oil',t:'k',ic:'fry',name:'새 튀김 기름',desc:'튀김이 25% 빨리, 한 바구니에 6개까지',price:70000,nd:'km'},
 {id:'knife',t:'k',ic:'knife',name:'잘 드는 칼',desc:'순대를 세 번만 썰면 돼요 (지금 다섯 번)',price:40000,nd:'sd'},
 {id:'timer',t:'k',ic:'timer',name:'주방 타이머',desc:'딱 좋은 초록 시간이 1.6배 길어져요',price:60000},
 {id:'fridge',t:'k',ic:'fridge',name:'업소용 냉장고',desc:'재료를 두 배까지 쌓아 둘 수 있어요',price:80000},
 {id:'lantern',t:'s',ic:'lantern',name:'분식 등불',desc:'처마에 등불이 걸려요. 손님이 25% 더 기다려요',price:70000},
 {id:'radio',t:'s',ic:'radio',name:'빨간 라디오',desc:'선반에 라디오를 놓아요. 손님이 15% 더 기다려요',price:45000},
 {id:'cat',t:'s',ic:'cat',name:'복고양이',desc:'선반 위에서 손을 흔들어요. 팁이 10% 늘어요',price:30000},
 {id:'plant',t:'s',ic:'plant',name:'초록 화분',desc:'가게가 화사해져요. 팁이 10% 늘어요',price:15000},
 {id:'board',t:'s',ic:'bag',name:'골목 입소문',desc:'손님이 15% 더 자주 와요',price:110000,day:3},
 {id:'card',t:'b',ic:'card',name:'카드 단말기',desc:'계산이 빨라져 팁이 10% 늘어요',price:50000},
 {id:'chili',t:'b',ic:'sauce',name:'비법 양념장',desc:'떡볶이와 순대를 700원 더 받아요',price:130000,nd:'tb'},
 {id:'bulk',t:'b',ic:'bread',name:'도매상 거래',desc:'모든 재료를 15% 싸게 사요',price:90000,day:3},
 {id:'phone',t:'b',ic:'bean',name:'아침 정기 배송',desc:'아침마다 재료를 기본량까지 채워 줘요 (재료값은 내요)',price:25000,day:3},
];
// things for the hanok shop
// the deposit for the hanok shop. A shop that was already saving for it keeps the price it was told (S.dpt)
export const depN=()=>S.dpt,MVDAY=10;
export const HOME=[
 {id:'screen',ic:'screen',name:'꽃 병풍',desc:'창가에 병풍을 세워요. 팁이 10% 늘어요',price:150000},
 {id:'cheong',ic:'cheong',name:'청사초롱',desc:'홀에 초롱을 달아요. 손님이 10% 더 기다려요',price:110000},
 {id:'moon',ic:'moon',name:'달항아리',desc:'조리대 옆에 놓아요. 손님이 10% 더 자주 와요',price:130000}];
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
 {n:'세라 씨',fav:'sq',s:['합주 끝나면 늘 여기 불빛부터 생각나요.','이번 주말에 골목에서 버스킹해요!','첫 앨범 나오면 가게에서 틀어 주세요.'],h:'long',hc:'#8d3f52',t:'hoodie',tc:'#33333d',b:'skirt',bc:'#5a5a68',f:1},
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
// first: never here before. warm: has eaten here once or twice. reg: a regular. The words are about what the owner did for them, not only about the food
const SAY={
 a:{first:['불빛이 따뜻해 보여서 저도 모르게 들어왔어요.','냄새 맡고 발길을 돌렸어요. 잘 온 것 같아요.','친구가 울적한 날엔 여기 가 보래요.'],bad:['지난번엔 급해서 그냥 갔는데, 자꾸 아쉽더라고요. 오늘은 꼭 먹고 갈래요.'],last:[w=>`지난번 ${w}, 집에 가는 내내 마음이 따뜻했어요.`,w=>`힘든 하루였는데 ${w} 생각하니까 버텨지더라고요.`,w=>`${w} 먹으러 일부러 한 정거장 먼저 내렸어요.`],fav:['사장님, 저 늘 먹던 걸로요! 오늘 이 시간만 기다렸어요.','말 안 해도 아시죠? 그래서 여기가 좋아요.'],warm:['다시 왔어요. 여기 오면 마음이 놓여요.','사장님이 웃어 주셔서 또 오고 싶었어요.'],reg:['사장님, 오늘도 불 켜져 있어서 다행이에요.','여기 오면 하루가 좋게 끝나요.','이사 갈까 했는데 이 집 때문에 못 가겠어요.','오늘 좋은 일이 있었어요. 사장님한테 제일 먼저 말하고 싶었어요.']},
 t:{first:['우와, 여기 새로 생겼어요? 우리 동네 좋아졌다!','학교 애들이 여기 사장님 진짜 친절하대요!'],bad:['저번엔 학원 늦어서 뛰어갔어요. 오늘은 여기부터 왔어요!'],last:[w=>`저번에 먹은 ${w} 덕분에 시험 때 안 떨었어요!`,w=>`수업 시간 내내 ${w} 생각만 했어요. 진짜로요.`],fav:['사장님! 저 뭐 먹을지 아시죠? 역시!'],warm:['여기선 아무도 성적 안 물어봐서 좋아요.','또 왔어요! 저 기억하세요?'],reg:['오늘도 왔어요! 저 여기 없으면 못 살아요.','속상한 일 있었는데 사장님 보니까 괜찮아졌어요.','나중에 어른 돼도 이 맛은 기억날 것 같아요.']},
 k:{first:['안녕하세요! 여기 불빛이 별 같아요!','엄마가 여기서 먹어도 된대요!'],bad:['저번에 못 먹어서 속상했어요. 오늘은 백까지 세면서 기다릴 거예요!'],last:[w=>`${w} 먹은 거 일기에 썼어요! 선생님이 별 도장 찍어 줬어요!`,w=>`저번에 ${w} 먹고 키가 큰 것 같아요!`],fav:['저 알죠? 맨날 먹는 거 주세요!'],warm:['사장님 손은 마법 손이에요?','또 왔어요! 어제 꿈에도 왔어요!'],reg:['사장님! 저 여기까지 뛰어왔어요!','저 오늘 울 뻔했는데 여기 와서 안 울었어요.','우리 가족 그림에 사장님도 그렸어요!']},
 o:{first:['불 켜진 집이 있길래 들어와 봤지. 참 포근하네.'],bad:['저번엔 다리가 아파서 먼저 갔어. 그래도 자꾸 생각나더라고.'],last:[w=>`저번에 먹은 ${w}, 오랜만에 밥 먹은 것처럼 든든했어.`,w=>`${jo(w,'이','가')} 생각나서 나왔지. 이 나이에 설레더라고.`],fav:['사장님, 나 늘 먹던 거 알지? 알아주니 고맙네.'],warm:['혼자 먹는 밥보다 여기 한 그릇이 낫지.','또 왔어. 사장님 얼굴이 약이야.'],reg:['사장님도 챙겨 먹으면서 일해요. 오래 봐야지.','불 켜진 거 보고 왔어. 그 불이 참 고마워.','사장님 덕에 바깥나들이가 즐거워졌어.']},
 m:{first:['새로 온 사장님이구나. 골목이 환해졌네. 반가워요!'],bad:['저번엔 일하다 말고 와서 먼저 갔지. 미안해서 오늘은 일찍 왔어.'],last:[w=>`저번에 먹은 ${w}, 그거 먹고 오후 내내 힘이 났어.`,w=>`점심부터 ${w} 생각이 나더라고. 솜씨가 보통이 아니야.`],fav:['늘 먹던 걸로 부탁해요, 사장님! 이 맛에 일하지.'],warm:['처음 봤을 때보다 손이 훨씬 빨라졌네!','또 왔어요. 이 집은 정이 있어.'],reg:['사장님 온 뒤로 이 골목에 사람이 돌아왔어.','장사 잘되네! 내가 다 뿌듯해.','힘들면 말해요. 우리가 남인가.']}};
// ---- said after eating. Everybody's own words, warmer with one, three and six hearts
const LOVE=[
 ['오늘 처음으로 웃었어요. 사장님 떡볶이 덕분에요.','회사에선 늘 괜찮은 척하는데, 여기선 안 그래도 돼서 좋아요.','발표를 잘한 날도 망친 날도 여기부터 와요. 사장님은 늘 똑같이 반겨 주시니까요.'],
 ['이거 먹으니까 공부할 힘이 나요. 진짜예요!','집 말고 마음 편한 데가 생겼어요. 여기요.','나중에 누가 제일 고마운 어른이 누구냐고 물으면 사장님이라고 할 거예요.'],
 ['아이고, 속이 다 풀리네. 누가 이렇게 정성껏 해 줘.','영감 간 뒤로 국물 맛을 잊고 살았는데, 사장님이 찾아 줬어.','사장님은 음식만 파는 게 아니야. 늙은이 외로움도 덜어 줘.'],
 ['길에서 쌓인 피로가 여기서 다 녹았어요.','온종일 문 앞에 두고만 다니는데, 여기선 제 얼굴 보고 웃어 주시잖아요.','오늘 그만둘까 했거든요. 이거 먹고 한 바퀴 더 돌기로 했어요.'],
 ['그림이 안 풀렸는데 지금 막 떠올랐어요! 사장님 덕분이에요.','제 졸업 작품에 사장님 손을 그리고 싶어요. 제일 따뜻한 손이거든요.','언젠가 유명해지면 말할래요. 제 첫 응원은 붕어빵이었다고요.'],
 ['허, 순대 썬 것 좀 봐. 정성이 보이네.','나도 손으로 먹고사는 사람이라 알아. 사장님은 진짜야.','사장님 보면서 나도 가게 문 다시 닦았어. 고마워.'],
 ['꼬리까지 다 먹었어요! 세상에서 제일 맛있어요!','엄마가 저 요즘 잘 웃는대요. 여기 와서 그런 거예요!','제 꿈이 사장님이에요. 분식집 말고, 그냥 사장님이요!'],
 ['살 것 같아요. 야근도 이 맛이면 버티죠.','요즘 저를 챙겨 주는 건 사장님 떡볶이뿐이에요.','힘든 시간이었는데 매일 갈 데가 있어서 견뎠어요. 정말 고마워요.'],
 ['방금 멜로디가 떠올랐어요. 맛있으면 원래 그래요!','공연 망친 날에도 여기 오면 다시 노래하고 싶어져요.','제 노래에 불빛 얘기가 많죠? 그거 다 이 가게예요.'],
 ['어쩜, 꽃보다 냄새가 더 좋네!','꽃은 며칠이면 지는데, 사장님 음식은 마음에 오래 남아.','힘든 날 있으면 꼭 말해. 사장님이 우리한테 해 준 만큼 해 줄게.'],
 ['캬, 이 국물이면 밤새 달리지!','오늘 태운 손님한테도 자랑했어. 내 단골집이라고.','집보다 먼저 들르게 돼. 여기 오면 오늘도 잘 살았다 싶거든.'],
 ['헐, 진짜 맛있어요! 사진 찍는 것도 까먹었어요!','무대 서기 전에 떨리면 이 토스트를 생각해요. 그럼 괜찮아져요.','친구랑 싸우고 왔는데, 하나 포장해서 화해하러 갈래요!'],
 ['막혔던 문장이 방금 풀렸어요. 국물 한 모금에요.','사장님은 모르시죠? 여기서 위로받고 가는 사람이 얼마나 많은지.','제 책의 제일 따뜻한 장면은 전부 여기서 봤어요.'],
 ['옛날 그 맛이야. 눈물이 다 나네.','젊은 사람이 이렇게 정성을 들이니, 골목이 살아나는구먼.','내 오십 년 본 가게 중에 제일이야. 오래오래 해 줘요.'],
 ['이사 와서 낯설었는데, 이제 우리 동네 같아요.','남편이 그러는데, 제가 여기 다녀오면 표정이 좋대요.','속상한 날엔 남편이 먼저 말해요. 거기 가자고. 그럼 둘 다 웃어요.'],
 ['우와! 홈런 친 것보다 좋아요!','삼진 당한 날인데, 이거 먹고 다시 해 보기로 했어요!','이기면 여기, 져도 여기! 사장님은 언제나 우리 편이니까요!'],
 ['남이 해 준 음식이 이렇게 맛있을 줄이야.','같은 장사꾼이라 알지. 이 맛은 새벽부터 준비한 맛이야.','사장님 덕에 나도 첫날 마음이 생각났어. 내일은 빵을 더 정성껏 구울게.'],
 ['따뜻해요. 오늘 밤은 잘 버틸 수 있을 것 같아요.','늘 남을 돌보는데, 여기선 제가 돌봄받는 기분이에요.','힘들어하는 환자분께 이 가게 얘기를 해 드렸어요. 나으면 꼭 온대요.'],
 ['이상 무! 맛은 이상하게 훌륭합니다!','순찰하다 이 집 불빛이 보이면 저도 안심이 됩니다.','골목을 지키는 건 접니다만, 사람들 마음은 사장님이 지키십니다.'],
 ['와! 이 맛, 엄마한테 전화해서 자랑할 거예요!','한국 와서 외로웠어요. 이제 안 외로워요. 여기 있으니까요.','제 나라 말로 고맙다는 말을 전부 써도 모자라요. 사장님 최고예요!'],
 ['곱다, 고와. 손끝이 야무지네.','바느질이나 음식이나 정성이야. 사장님은 그걸 알아.','내 손녀 같아서 하는 말인데, 정말 잘하고 있어. 자랑스러워.'],
 ['얍! 힘이 백 배 됐어요!','오늘 져서 울었는데, 다 먹으니까 안 슬퍼요!','사부님이 강한 사람은 따뜻한 사람이래요. 그럼 사장님이 제일 세요!']];
const THX={a:['정성이 느껴져요. 잘 먹었습니다, 사장님.','오늘 하루가 이걸로 다 괜찮아졌어요.','이런 가게가 있어서 다행이에요.'],t:['와, 진짜 인생 맛집이에요!','내일 애들 다 데려올게요!'],k:['배도 따뜻하고 마음도 따뜻해요!','사장님 최고! 하늘만큼 최고!'],o:['잘 먹었어요. 참 오랜만에 대접받은 것 같네.','고마워요. 덕분에 집 가는 길이 든든하겠어.'],m:['이야, 이 집 오래가겠어. 내가 장담해.','잘 먹었어. 사장님 손맛에 정이 들었네.']};
// what this guest says once the food is gone. best: everything was just right
// words about a dish wait until it is sold here, thanks for one until they have just eaten it
const WORD={떡볶이:['tb','tc','rb'],붕어빵:['bp','bc','bs'],순대:['sd'],국물:['em'],토스트:['t1','t2'],김말이:['km'],튀김:['km','sq','sw']};
const fits=(t,f)=>Object.entries(WORD).every(([w,l])=>!t.includes(w)||l.some(f));
export const thanks=(ni,best,q)=>{const h=S.hearts[ni]||0,L=LOVE[ni];if(!L)return null;const l=L.slice(0,h>=8?3:h>=4?2:1).filter(t=>fits(t,k=>q[k]));return best&&l.length&&R()<.75?l[R()*l.length|0]:THX[TONE[ni]][R()*THX[TONE[ni]].length|0]};
export const bye=ni=>{const l={a:['덕분에 힘났어요!','잘 먹었습니다!','또 올게요!'],t:['최고예요!','내일 또 와요!'],k:['다 먹었어요!','사장님 최고!'],o:['잘 먹었어요.','고마워요, 사장님.'],m:['든든하네!','역시 이 집이야!']}[TONE[ni]||'a'];return l[R()*l.length|0]};
export const nth=n=>n<30?0:n===30||n===50||n%100===0?n:0;
export const nthSay=(ni,n)=>({k:`제가 ${n}번째예요? 우와! 사장님, ${n}번이나 맛있게 해 준 거예요?`,o:`내가 ${n}번째 손님이라고? 그 많은 사람을 다 따뜻하게 해 줬구먼.`,t:`제가 ${n}번째 손님이라고요? 대박! 사장님 진짜 대단해요!`,m:`내가 ${n}번째야? 이야, 하나하나 쌓아서 여기까지 왔네. 장해!`}[TONE[ni]]||`제가 ${n}번째 손님이래요. ${n}번의 정성이라니, 정말 대단하세요.`);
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
 if(S.pr[ni]&&R()<.6)return p(POST[ni]);if(h>=3&&q[NPC[ni].fav]&&R()<.6)return p(T.fav);if(m?.k&&PROD[m.k]&&!(PROD[m.k].se&&m.d<S.sday)&&R()<.6)return p(T.last)(PROD[m.k].n);return h>=1?p(h>=3?T.reg:T.warm):null}
// the next story this person is ready to tell
export const untold=ni=>{const t=S.told[ni]||0;return t<3&&(S.hearts[ni]||0)>=TH_[t]&&fits(NPC[ni].s[t],open)?t:-1};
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
const fresh=()=>({v:2,day:1,money:5000,up:{},hearts:{},inv:{bpb:26,bean:21,em:21},long:1,met:{},cook:{},total:0,served:0,best:{},rep:0,place:0,mv:0,mvd:0,dep:0,dpt:500000,sty:{w:0,t:0,c:0},own:{},dl:0,dlo:1,dr:[0,0],told:{},mem:{},prd:{},pr:{},tm:0,tune:0,photo:'',off:{},star:'',sets:[],bd:0,rec:{},pd:0,pend:0,pendr:0,sn:0,sd:0,sc:0,sv:0,sday:0,sea:{},mid:null,al:{},alo:{},alv:1,alb:0,yd:0,yn:0,f2:0,fn:0,ay:0,an:0,fd:0,fpic:'',ease:'norm',un:{},gp:0,bx:0,fvs:0,seen:{},snd:{m:1,s:1},gfx:0});
// ---- one new thing at a time. Dishes come every fifth day, a new kind of fun on days in between. [what, the first day it may come]
export const GROW=[['tb',5],['t1',10],['km',15],['sd',20],['bc',25],['t2',30],['sq',35],['tc',40]],GROWF=[['fever',2],['run',4],['gold',6],['box',8]];
export const FUN={fever:{n:'피버 타임',ic:'fire',d:'빠르게 대접해서 불꽃을 채워요. 가득 차면 눌러 보세요!'},run:{n:'끝없이 영업',ic:'bp',d:'손님을 세 번 놓칠 때까지 계속돼요.'},gold:{n:'황금 음식',ic:'gold',d:'딱 좋게 만들면 가끔 금빛으로 나와요. 값은 다섯 배를 더 받아요!'},box:{n:'행운 상자',ic:'luck',d:'장사를 마치면 상자 하나를 골라 열어요.'}};
export const has=k=>!!S.un[k];
export const isNewFun=()=>Object.keys(FUN).filter(k=>S.un[k]>(S.pd||S.day-1));
// a dish that is due comes first, also on the day the season turns; the rest waits for a day of its own
function grow(turn){const f=l=>l.find(([k])=>!S.un[k]),due=x=>x&&S.day>=x[1]?x:0,x=due(f(GROW))||!turn&&due(f(GROWF));if(x)S.un[x[0]]=S.day}
// saves from before the three paces and the slower menu: what was already there stays
const WAS={tb:2,run:3,t1:3,km:4,sd:5,bc:6,t2:7,sq:8,tc:9},TO={easy:'norm',busy:'hard'};
function mig(s){if((s.v||1)>1)return s;s.v=2;s.ease=TO[s.ease]||'norm';const r=s.rec||{};s.rec={...(r.easy?{norm:r.easy}:{}),...(r.busy?{hard:r.busy}:{})};if(!s.un){s.un={};for(const k in WAS)if((s.day||1)>=WAS[k])s.un[k]=WAS[k];if(s.day>2)s.un.fever=s.day}if(s.day>1||s.total>0)(s.seen||={}).tut=1;return s}
export const EASE=['easy','norm','hard'],EN=['쉬움','보통','어려움'],lv=()=>Math.max(0,EASE.indexOf(S.ease)),E3=a=>a[lv()];
export let S=fresh();
// three shops can be kept side by side; the first place is the one from before there were several
const SL_=i=>i?KEY+'-'+(i+1):KEY,read=i=>{try{const s=JSON.parse(localStorage.getItem(SL_(i)));return s&&s.day&&(s.day>1||s.total>0||s.place||s.mid)?s:null}catch(e){return null}};
export let slot=0;try{slot=Math.min(2,Math.max(0,+localStorage.getItem(KEY+'-at')||0))}catch(e){}
const seat=i=>{slot=i;try{localStorage.setItem(KEY+'-at',i)}catch(e){}};
export const saves=()=>[0,1,2].map(read);
// go to another shop; sound and picture settings stay as they are on this device
export function use(i){const k={snd:S.snd,gfx:S.gfx};seat(i);S=fresh();load();Object.assign(S,k);storeSet();return S}
export function wipe(i){try{localStorage.removeItem(SL_(i))}catch(e){}}
export function load(){try{const s=JSON.parse(localStorage.getItem(SL_(slot)));if(s&&s.day){mig(s);if(!s.alv){s.alv=1;s.alo={};for(const r in s.al||{})if(s.al[r])s.alo[r]=1}if(s.mv===1&&!s.dpt)s.dpt=250000;if(!s.long){for(const k in s.inv)s.inv[k]=Math.ceil(s.inv[k]*1.3);s.long=1}if(s.sn==null&&s.day>5)s.sd=SLEN-2;S=Object.assign(fresh(),s);if(S.pend&&!S.mid){S.rep+=S.pendr||0;pass(S.pend)}}}catch(e){}return S}
// n days go by. pd is the day before, so that dishes from every day in between count as new
export function pass(n){S.pd=S.day;S.day+=n;S.pend=S.pendr=0;S.sd+=n;const turn=S.sd>=SLEN;grow(turn);if(turn){S.sn=(S.sn+1)%4;S.sd=0;S.sc++;S.sday=S.day;S.inv.sea=ING.sea.base}}
export const runDays=(t,served)=>served<5?0:Math.min(4,1+(t/240|0));
export function store(){try{localStorage.setItem(SL_(slot),JSON.stringify(S))}catch(e){}}
// settings changed in the middle of a day: keep the money and stock that were saved in the morning
export function storeSet(){try{const s=mig(JSON.parse(localStorage.getItem(SL_(slot)))||fresh());for(const k of['snd','gfx','ease','tune'])s[k]=S[k];localStorage.setItem(SL_(slot),JSON.stringify(s))}catch(e){}}
// neighbours help out when the till is empty, so that a bad day never ends the game
export function help(){if(S.money>=3000)return 0;S.money=3000;for(const k of IK)if(openIng(k))S.inv[k]=Math.max(inv(k),Math.ceil(ING[k].base*.5));return 1}
export function reset(i=slot){seat(i);const k={snd:S.snd,gfx:S.gfx,ease:S.ease};S=Object.assign(fresh(),k);store();return S}
// the day a dish came onto the menu, 0 while it is still to come
// a dish of the hanok shop waits for the move, and until two days after the corner it is cooked in has opened
const plDay=p=>Math.max(S.mvd+p.pl-1,stDay(p.st)+2);
const since=k=>{const p=PROD[k];return p.se?S.sc>0?S.sday:0:p.pl?S.place&&S.day>=plDay(p)?plDay(p):0:k==='bp'||k==='em'?1:S.un[k]||0};
export const open=k=>since(k)>0;
export const stOpen=st=>st==='bp'||st==='em'||PK.some(k=>PROD[k].st===st&&!PROD[k].pl&&S.un[k]>0);
export const stDay=st=>Math.min(...PK.filter(k=>PROD[k].st===st&&!PROD[k].pl&&!PROD[k].se).map(k=>since(k)||1e9));
// today's board: the player leaves dishes off, marks one, and adds sets of their own
export const onb=k=>open(k)&&!S.off[k];
export const setOk=s=>Object.keys(s.q).every(onb);
export const setPrice=q=>Object.entries(q).reduce((a,[k,n])=>a+n*price(k),0);
export const starQ=()=>{const s=S.sets.find(s=>s.id===S.star);return s?setOk(s)?s.q:null:S.star&&onb(S.star)?{[S.star]:1}:null};
// a whole order: sometimes one of the sets, otherwise single dishes
export function order(ev,npc){const l=S.sets.filter(setOk);if(l.length){const me=npc&&l.find(s=>s.q[npc.fav]),st=l.find(s=>s.id===S.star);let s=null;if(st&&R()<.42)s=st;else if(me&&R()<.3)s=me;else if(R()<.12+.06*l.length)s=l[R()*l.length|0];if(s)return{q:{...s.q},set:s}}return{q:genOrder(ev,npc)}}
export const setNames=()=>[...[['눈 오는 날 세트','첫눈 세트'],['벚꽃 소풍 세트','봄바람 세트'],['장마철 세트','여름밤 세트'],['단풍 세트','가을 산책 세트']][S.sn],...SETN];
// part-timers of the hanok shop: what each does, what it costs to take them on, then to teach them twice
export const ALBA={bp:{n:'붕어빵 담당',ic:'bp',p:150000},em:{n:'어묵 담당',ic:'em',p:120000},tb:{n:'떡볶이 담당',ic:'tb',p:180000},ts:{n:'토스트 담당',ic:'t1',p:180000},fr:{n:'튀김 담당',ic:'fry',p:150000},sd:{n:'순대 담당',ic:'sd',p:150000},hand:{n:'서빙 담당',ic:'bag',p:200000}};
export const alCost=r=>ALBA[r].p*[1,2,4][S.al[r]||0];
// pay goes by what they sell: about what is left after the ingredients, so a shop left to them only breaks even
export const CUT=.5,CUTH=.15;
export const alOn=()=>Object.keys(ALBA).filter(r=>S.al[r]&&S.alo[r]);
export const SETN=['골목 한 상','뜨끈바삭 세트','야근 퇴치 세트','오늘도 수고했어','엄마 몰래 세트','둘이서 하나','배고픈 고양이','든든한 저녁','비밀 레시피','기분 좋은 날'];
export const openIng=k=>(USE[k]||[k]).some(open);
export const isNew=k=>since(k)>(S.pd||S.day-1);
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
export const fee=d=>d<3?0:Math.min(8000,1000+450*(d-3))+(S.place?4000:0);
// tables out in the alley: what they cost, and whether they are there
export const YDP=1500000,F2P=3000000;
// the alley across the road, brought back to life in five steps. a: what the neighbour says before, b: after
export const ALY=[
 {n:'골목 불빛',p:1000000,d:'전구와 청사초롱을 달아 어두운 밤길을 밝혀요.',w:'건우 순경',a:'사장님, 밤이면 골목이 어두워서 늘 걱정이었어요. 불을 밝히면 다들 안심하고 다니겠는데요?',b:'골목이 이렇게 환하니까 순찰길이 꼭 산책길 같아요. 고맙습니다, 사장님!',go:'전구를 달고',c:'제가 스위치 켤게요. 하나, 둘, 셋!'},
 {n:'꽃길',p:1500000,d:'화분과 덩굴 꽃, 쉬어 갈 벤치를 놓아요.',w:'미숙 이모',a:'꽃은 우리 집에 얼마든지 있어! 화분만 놓으면 골목을 꽃길로 만들어 줄게.',b:'지나가던 사람들이 다 멈춰 서서 사진을 찍어. 우리 골목이 이렇게 예뻤나?',go:'꽃을 심고',c:'짠, 다 심었어! 하나, 둘, 셋 하면 봐!'},
 {n:'이웃 가게 새 단장',p:2500000,d:'벽을 새로 칠하고 지붕마다 커다란 장식을 올려요.',w:'덕수 아저씨',a:'벽이 낡아서 손님들이 그냥 지나치곤 했어요. 칠하는 건 우리가 다 같이 할게요!',b:'우리 지붕에 빵 올라간 거 보셨어요? 구경하러 온 손님들로 북적북적해요. 다 사장님 덕분이에요.',go:'쓱싹쓱싹, 벽을 칠하고',c:'칠도 다 말랐어요. 하나, 둘, 셋!'},
 {n:'돌길',p:3000000,d:'울퉁불퉁한 찻길에 따뜻한 색 돌을 깔아요.',w:'순자 할머니',a:'비만 오면 길에 물이 고여서 발이 푹 젖었지. 돌을 깔면 참 좋겠네.',b:'아이고, 발이 편하네. 이제 매일 걸어서 올 수 있겠어.',go:'하나하나 돌을 깔고',c:'다 깔았네. 이제 불을 켜 봐요.'},
 {n:'골목 문과 시계',p:5000000,d:'골목 이름을 단 커다란 문과 시계를 세워요.',w:'김 사장님',a:'이제 이 골목에도 이름이 있어야지. 다들 모여서 정했어. 뚕화골목!',b:'사장님 가게에 불이 켜지면서 골목이 다시 살아났잖아. 그래서 이 이름이야.',go:'영차영차, 문을 세우고',c:'시계도 잘 간다. 자, 하나, 둘, 셋!'}];
// what people out for a walk say, by the way they talk; the last list goes by how far the alley has come
export const ALK={a:['저녁 먹고 이 골목 한 바퀴 도는 게 요즘 낙이에요.','사장님도 산책 나오셨어요? 오늘도 고생 많으셨어요.'],t:['여기서 사진 찍으면 진짜 잘 나와요!','친구들한테도 이 골목 알려 줬어요.'],k:['사장님이다! 같이 놀아요!','저기 끝까지 달리기할 거예요!'],o:['바람이 좋네. 천천히 걷다 가요.','골목에 사람 소리가 나니 참 좋구먼.'],m:['오늘은 가게 문 닫고 나도 산책이야.','사장님 덕에 골목에 활기가 도네.']};
export const ALV=['전구가 켜지니까 골목이 꼭 잔칫날 같아요.','꽃향기가 여기까지 나요.','지붕 위 커피잔 봤어요? 김도 나요!','돌길을 걸으면 또각또각 소리가 나요.','뚕화골목! 이름이 참 예뻐요.'];const yd=()=>S.place&&S.yd?S.f2?2:1:0;
export function rules(){const e=lv(),k=Math.min(1,(S.day-1)/9),u=S.up;
 return {len:[200,200,225][e],pat:[135,95,68][e]*(u.lantern?1.25:1)*(u.radio?1.15:1)*(S.place?1.12:1)*(S.place&&u.cheong?1.1:1),gap:([19,15,11][e]-[5,4.5,4][e]*k)/(u.board?1.15:1)/(S.place&&e<2?1.12:1)/(S.place&&u.moon?1.1:1)/[1,1.12,1.22][yd()],max:Math.min(e?5:4,Math.round([1.6,2.4,3][e]+k*[1.8,2.2,2.2][e]))+(S.place&&e>1?1:0)+yd(),dlv:[.12,.38,.62],eta:[120,95,75][e],late:[150,120,95][e],tip:1+.1*['cat','plant','card',...(S.place?['screen']:[])].filter(x=>u[x]).length+.05*lvl()+.03*(S.ay||0)}}
// how many guests bring a lost fish back, how long the green time is, how long a fever lasts
export const BACKN=()=>20,GREENX=()=>E3([1.5,1,1]),FEVT=()=>E3([18,15,12]);
// ---- open until three guests have left hungry. One hour in the shop lasts HOUR seconds, the last of them quiet
export const HOUR=75,CALM=13;
const HEV=[null,'school','critic','snow','fest',null];
export const hourEv=h=>HEV[h%6];
export const hourN=h=>{const t=(17+h)%24,n=(t+11)%12+1;return(!t?'밤 ':t<5?'새벽 ':t<11?'아침 ':t<17?'낮 ':t<20?'저녁 ':'밤 ')+n+'시'};
// after the fifth hour (sooner while there are few dishes) it goes on getting harder without a floor, so that even a skilled run ends in one sitting
// with few dishes everything is quick to make, so the run has to tighten sooner, or one early run pays for the whole shop
const FEW=1;
export function hourRules(h){const e=lv(),r=rules(),n=PK.filter(open).length,l=Math.max(0,h-Math.min(5,n)+(e?0:1.5))*(1+FEW*Math.max(0,Math.min(1,(9-n)/7)));return{...r,len:1e9,gap:Math.max([6.2,5.6,4.2][e],[16.5,12.5,10.8][e]*Math.pow([.935,.935,.915][e],h))*Math.pow([.945,.955,.965][e],l)/(S.up.board?1.08:1),pat:r.pat*Math.max([.54,.5,.5][e],1.12*Math.pow([.972,.968,.953][e],h))*Math.pow([.87,.9,.93][e],l),max:Math.min((S.place?6:5)+yd(),([2.4,3,3][e]+h*[.42,.5,.5][e])|0)}}
export const recKey=()=>S.ease;
// ---- the lucky box after a day: three boxes with something in each, one may be opened
export function boxes(){const b=Math.min(12000,1500+350*S.day),one=()=>{const r=R(),low=IK.filter(k=>openIng(k)&&used(k)&&inv(k)<cap(k)*.8);return r<.06?{t:'big',v:Math.round(b*7/1000)*1000}:r<.22?{t:'fever'}:r<.45&&low.length?{t:'stock',l:low}:{t:'coin',v:Math.round(b*(.7+R()*1.3)/100)*100}};return[one(),one(),one()]}
export function openBox(x){if(x.v){S.money+=x.v;S.total+=x.v}if(x.t==='fever')S.fvs=1;if(x.t==='stock')for(const k of x.l)S.inv[k]=cap(k);S.bx=0}
const R=Math.random;
export function genOrder(ev,npc){
 const pool=PK.filter(onb);let n=1+(R()<(S.day>2?.5:.3)?1:0)+(S.day>4&&R()<.22?1:0);const ks=[];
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
export function goals(){const r=rules();let v=0;for(let i=0;i<300;i++)v+=value(order().q);v/=300;const est=v*(r.len/r.gap+1.5)*(S.place?E3([.88,.88,.85]):1);return E3([[.28,.52,.78],[.33,.62,.9],[.25,.45,.66]]).map(f=>Math.max(1000,Math.round(est*f/1000)*1000))}
export function missions(){const pool=[];const o=PK.filter(onb);
 pool.push({t:'serve',n:6+Math.min(9,S.day),d:n=>`손님 ${n}명 대접하기`},{t:'perfect',n:4+Math.min(9,S.day),d:n=>`딱 좋은 음식 ${n}개 만들기`},{t:'combo',n:3+Math.min(4,S.day>>1),d:n=>`${n}번 연속으로 빠르게 내주기`},{t:'noleft',n:1,d:()=>'그냥 돌아가는 손님 없이 마치기'},{t:'noburn',n:1,d:()=>'음식 하나도 안 태우기'});if(dlvOn())pool.push({t:'dlv',n:2,d:n=>`배달 ${n}건 보내기`});
 const k=o[R()*o.length|0];pool.push({t:'sell',k,n:({bp:6,em:6,bc:5,bs:4,km:5,sq:4,sw:4}[k]||3),d:n=>`${PROD[k].n} ${n}개 팔기`});
 return pool.sort(()=>R()-.5).slice(0,3).map(m=>({...m,txt:m.d(m.n),c:0,r:1500+S.day*250}))}
export const won=n=>Math.round(n).toLocaleString('ko-KR');
