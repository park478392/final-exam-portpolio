import mongoose from 'mongoose'

const examples = [
  {
    id: '656000000000000000000003',
    author: '김하늘 (예시)',
    title: '3주차 실습 기록 | App Router에서 layout과 page 나누기',
    content: '처음에는 페이지마다 헤더를 넣었는데, 공통 헤더를 layout.tsx로 옮기니 프로젝트 목록과 상세 화면에서 같은 메뉴를 쓸 수 있었다. page.tsx에는 경로마다 바뀌는 내용만 남겼다.\n\n서버 컴포넌트에서 데이터를 읽고, 클릭에 따라 상태를 바꾸는 버튼만 클라이언트 컴포넌트로 분리했다. 다음 실습에서는 동적 경로에서 존재하지 않는 주소도 확인해 보고 싶다.',
  },
  {
    id: '656000000000000000000005',
    author: '이도윤 (예시)',
    title: '5주차 실습 기록 | 글쓰기 폼과 Server Action',
    content: '제목과 본문을 폼에 적으면 Server Action이 FormData로 값을 받는다. 공백만 입력한 경우를 막으려고 서버에서도 trim한 뒤 길이를 검사했다. 브라우저 입력 칸의 required 설정은 입력할 때 바로 알려 주는 데 쓰였다.\n\n저장 버튼에는 useFormStatus를 적용했다. 요청이 진행 중일 때 버튼을 비활성화해서 같은 글을 연달아 누르는 상황을 줄일 수 있었다.',
  },
  {
    id: '656000000000000000000007',
    author: '최서연 (예시)',
    title: '7주차 실습 기록 | 로그인과 게시판 권한 확인',
    content: 'Auth.js의 Credentials 방식은 입력한 이메일로 사용자를 찾은 다음 bcrypt로 입력한 비밀번호와 저장된 해시를 비교한다. 로그인에 성공하면 세션을 확인해 회원에게만 허용된 기능을 보여 준다.\n\n게시판에서는 목록을 공개하고, 상세 페이지를 열거나 글을 저장할 때 서버에서 세션을 확인하도록 구성했다. 로그아웃한 상태로 상세 주소를 직접 입력하는 경우도 확인해 보니 권한 검사가 화면 뒤에서 어떻게 작동하는지 이해됐다.',
  },
]

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required')

try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
  const posts = mongoose.connection.collection('posts')
  const now = new Date()
  const result = await posts.bulkWrite(examples.map(({ id, ...post }) => ({
    updateOne: {
      filter: { _id: new mongoose.Types.ObjectId(id) },
      update: {
        $setOnInsert: {
          ...post,
          authorId: `example:${id}`,
          views: 0,
          createdAt: now,
          updatedAt: now,
        },
      },
      upsert: true,
    },
  })))
  console.log(`Example posts added: ${result.upsertedCount}`)
} finally {
  await mongoose.disconnect()
}
