# TH01 — Ứng dụng ghi chú đa màn hình

Ba màn hình (Danh sách, Chi tiết, Thêm/Sửa), dữ liệu ghi chú bằng useState và component tái sử dụng.

## Cấu trúc thư mục
```text
th01-notes/
├── index.js
├── app.json
├── package.json
├── .gitignore
├── App.js
├── README.md
└── src/
    ├── models/
    │   └── noteModel.js
    ├── services/
    │   └── notesService.js
    ├── components/
    │   └── NoteCard.js
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

## Giải thích từng file & chức năng code
| Tệp | Vai trò | Hàm & chức năng chính |
| --- | --- | --- |
| `src/models/noteModel.js` | Mô hình dữ liệu (Model) | Định nghĩa cấu trúc ghi chú gồm id, title, content, updatedAt và hàm createNote() để sinh ghi chú mới chuẩn hóa. |
| `src/services/notesService.js` | Dịch vụ dữ liệu (Service) | Chứa dữ liệu khởi tạo getInitialNotes() và các hàm xử lý danh sách findNoteById(), addNote(), updateNote(), deleteNote() — đổi dữ liệu ở đây giao diện tự cập nhật. |
| `src/components/NoteCard.js` | Component tái sử dụng | Hiển thị thẻ tóm tắt 1 ghi chú (tiêu đề, thời gian, 2 dòng nội dung) bằng View, Text, Pressable. Gọi onPress(note.id) khi chạm. |
| `src/screens/NotesListScreen.js` | Màn hình 1 — Danh sách ghi chú | Render FlatList bằng NoteCard, nút "+ Thêm mới" và ListEmptyComponent khi danh sách rỗng. |
| `src/screens/NoteDetailScreen.js` | Màn hình 2 — Chi tiết ghi chú | Hiển thị toàn bộ nội dung theo prop note. Có nút "← Danh sách", "Sửa" và xác nhận "Xóa" ngay trong giao diện (chạy tốt trên cả Expo Snack Web lẫn điện thoại). |
| `src/screens/NoteFormScreen.js` | Màn hình 3 — Thêm / Sửa ghi chú | Quản lý state cục bộ title, content, error. Hàm handleSubmit() dùng .trim() kiểm tra chuỗi rỗng trước khi gọi onSave(). |
| `App.js` | Điều phối trang & state trung tâm | Quản lý state notes, screen (list | detail | form), selectedNoteId, editingNoteId và gọi các hàm từ notesService.js. |

## Luồng xử lý trang & state
1. Mặc định screen = "list" → hiển thị NotesListScreen với mảng notes lấy từ getInitialNotes().
2. Chạm 1 NoteCard → gọi onPress(note.id) → App.js lưu selectedNoteId và đổi screen = "detail" → truyền prop note xuống NoteDetailScreen.
3. Chạm "+ Thêm mới" → đặt editingNoteId = null, đổi screen = "form" → mở NoteFormScreen ở chế độ tạo mới.
4. Chạm "Sửa" trong chi tiết → lưu editingNoteId = selectedNote.id, đổi screen = "form" → nạp sẵn tiêu đề/nội dung cũ.
5. Nhấn "Lưu ghi chú" → validate !title.trim() → gọi addNote() hoặc updateNote() trong notesService.js → cập nhật state notes.
6. Nhấn "Xóa" → hiện khung xác nhận trong NoteDetailScreen → xác nhận gọi deleteNote() → reset selectedNoteId = null, quay về "list".

## Sơ đồ luồng thao tác & trả lời định hướng PC1 (Bài_2-0004)
```text
[NotesListScreen (screen="list")]
   ├── Nhấn "+ Thêm mới" ──► [NoteFormScreen (screen="form", editingNoteId=null)]
   │                              ├── Nhấn "Hủy" ──► quay về Danh sách
   │                              └── Nhấn "Lưu" ──► addNote() ──► cập nhật state notes ──► Danh sách
   └── Nhấn 1 NoteCard(id) ──► [NoteDetailScreen (screen="detail", selectedNoteId=id)]
                                  ├── Nhấn "← Danh sách" ──► quay về Danh sách
                                  ├── Nhấn "Xóa" ──► xác nhận ──► deleteNote(id) ──► Danh sách
                                  └── Nhấn "Sửa" ──► [NoteFormScreen (screen="form", editingNoteId=id)]
                                                        ├── Nhấn "Hủy" ──► quay về Chi tiết
                                                        └── Nhấn "Lưu" ──► updateNote() ──► Chi tiết
```
1. **Cơ chế chuyển 3 màn hình:** dùng biến state `screen` (`'list' | 'detail' | 'form'`) trong `App.js`.
2. **Cách truyền dữ liệu sang chi tiết:** `NoteCard` gọi `onPress(note.id)`, `App.js` lưu `selectedNoteId` và gọi `findNoteById(notes, selectedNoteId)` để truyền prop `note` xuống `NoteDetailScreen`.
3. **Biến state lưu danh sách:** mảng `notes` trong `useState(() => getInitialNotes())` ở `App.js`; mỗi lần gọi `addNote`, `updateNote`, `deleteNote` trong `notesService.js` sẽ trả về mảng mới để React tự render lại.
4. **Thử nhanh trên Expo Snack:** mở https://snack.expo.dev → chọn tệp `App.js` → dán toàn bộ mã từ file `snack/App.js` trong dự án để chạy mô phỏng ngay trong 1 file (đã đánh dấu sẵn chú thích MODEL / SERVICE / COMPONENT / SCREENS).

## Đoạn code chính cho từng chức năng & màn hình
### 1. Mô hình dữ liệu ghi chú (Model — Bài_2-0004)
- **Tệp phụ trách:** `src/models/noteModel.js`
- **Cách hoạt động:** Tách riêng khuôn dữ liệu `{ id, title, content, updatedAt }`. Hàm `createNote()` tự sinh `id` duy nhất và cắt khoảng trắng thừa bằng `.trim()`.

```js
export function createNote({ title, content, updatedAt = 'Vừa tạo' }) {
  return {
    id: String(Date.now()),
    title: title.trim(),
    content: (content || '').trim(),
    updatedAt,
  };
}
```

### 2. Dịch vụ xử lý dữ liệu tách biệt (Service — Bài_2-0004)
- **Tệp phụ trách:** `src/services/notesService.js`
- **Cách hoạt động:** Toàn bộ thao tác thêm/sửa/xóa/tìm theo `id` nằm ở service và luôn trả về mảng mới (không sửa trực tiếp mảng cũ). Muốn đổi dữ liệu mẫu, chỉ cần sửa `getInitialNotes()`.

```js
export function findNoteById(notes, noteId) {
  return notes.find((item) => item.id === noteId) || null;
}

export function addNote(notes, payload) {
  const newNote = createNote(payload);
  return { nextNotes: [newNote, ...notes], created: newNote };
}

export function updateNote(notes, noteId, { title, content }) {
  return notes.map((item) =>
    item.id === noteId
      ? { ...item, title: title.trim(), content: content.trim(), updatedAt: 'Vừa sửa' }
      : item
  );
}

export function deleteNote(notes, noteId) {
  return notes.filter((item) => item.id !== noteId);
}
```

### 3. Điều phối 3 màn hình & truyền dữ liệu qua props
- **Tệp phụ trách:** `App.js`
- **Cách hoạt động:** Dùng `useState` lưu `screen` (`list | detail | form`), `selectedNoteId`, `editingNoteId`. Tìm đúng đối tượng bằng `findNoteById()` trước khi truyền prop `note` xuống màn hình chi tiết.

```js
const [notes, setNotes] = useState(() => getInitialNotes());
const [screen, setScreen] = useState('list');
const [selectedNoteId, setSelectedNoteId] = useState(null);
const [editingNoteId, setEditingNoteId] = useState(null);

const selectedNote = findNoteById(notes, selectedNoteId);
const editingNote = findNoteById(notes, editingNoteId);

const handleSelectNote = (noteId) => {
  setSelectedNoteId(noteId);
  setScreen('detail');
};
```

### 4. Component thẻ ghi chú tái sử dụng
- **Tệp phụ trách:** `src/components/NoteCard.js`
- **Cách hoạt động:** Nhận `note` và `onPress` qua props. Khi người dùng chạm vào thẻ, `NoteCard` gửi đúng `note.id` lên cho màn hình cha.

```js
export default function NoteCard({ note, onPress }) {
  return (
    <Pressable onPress={() => onPress(note.id)} style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>{note.title}</Text>
        <Text style={styles.meta}>{note.updatedAt}</Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {note.content || 'Chưa có nội dung'}
      </Text>
    </Pressable>
  );
}
```

### 5. Kiểm tra tiêu đề rỗng & xác nhận xóa chạy được trên Expo Snack Web
- **Tệp phụ trách:** `src/screens/NoteFormScreen.js · src/screens/NoteDetailScreen.js`
- **Cách hoạt động:** Kiểm tra `!title.trim()` khi lưu; và dùng state `confirming` ngay trong `NoteDetailScreen` thay vì chỉ dựa vào `Alert.alert` (vốn không bật popup trên một số trình duyệt Expo Snack Web).

```js
// Trong NoteDetailScreen.js
const [confirming, setConfirming] = useState(false);

{confirming ? (
  <View style={styles.confirmBox}>
    <Text>Bạn có chắc muốn xóa ghi chú này?</Text>
    <Pressable onPress={() => setConfirming(false)}><Text>Hủy</Text></Pressable>
    <Pressable onPress={onDelete}><Text>Xác nhận xóa</Text></Pressable>
  </View>
) : null}
```

## Công nghệ & phiên bản
- React Native `0.88.0`, Expo SDK `58` (khớp Expo Go 58.0.7), React `19.3.0`, JavaScript (`.js`)
- Hook: `useState`

## Cách chạy (tương thích Expo Go 58.0.7 — SDK 58)
### Bước 1: Mở đúng thư mục dự án, cài đặt & đồng bộ SDK 58
> Đảm bảo Terminal đang đứng bên trong thư mục có tệp `package.json` (gõ `dir` trên Windows hoặc `ls` trên macOS/Linux để kiểm tra) và chạy `npm install` **trước** các lệnh `npx expo ...`.

```bash
cd th01-notes
npm install --legacy-peer-deps
npm install expo@~58.0.0
npx expo install expo@~58.0.0 --fix
npx expo-doctor
```

### Bước 2: Khởi chạy (chọn theo tình trạng mạng)

**Trường hợp 1 — Máy tính và điện thoại dùng chung mạng Wi-Fi (cùng mạng LAN):**
```bash
npx expo start
```
Mở **Expo Go** trên điện thoại và quét mã QR hiện trong Terminal.

**Trường hợp 2 — Máy tính dùng Wi-Fi/mạng dây, điện thoại dùng 5G/4G (khác mạng):**
- **Cách 2A (khuyên dùng — tránh lỗi `@expo/ngrok` trên Windows):**
  ```bash
  npx expo login
  npx expo start --tunnel
  ```
  Đăng nhập cùng tài khoản Expo với điện thoại rồi quét mã QR.
- **Cách 2B (không cần đăng nhập / tunnel):**
  Bật **Điểm phát sóng cá nhân (Hotspot)** trên điện thoại, cho máy tính kết nối vào mạng Wi-Fi đó, rồi chạy:
  ```bash
  npx expo start
  ```

**Trường hợp 3 — Chạy thử trên trình duyệt máy tính (Web):**
```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

### Khắc phục lỗi thường gặp
- **`ConfigError: Cannot determine the project's Expo SDK version because the module 'expo' is not installed`**: do đứng sai thư mục (không có `package.json`) hoặc chưa cài `node_modules`. Hãy `cd th01-notes` rồi chạy `npm install --legacy-peer-deps` và `npm install expo@~58.0.0` trước khi chạy `npx expo start`.
- **`CommandError: Couldn't create a signed tunnel URL` hoặc lỗi cài `@expo/ngrok` trên Windows**: chạy `npx expo login` trước rồi mới chạy `npx expo start --tunnel`, hoặc dùng **Hotspot** (Cách 2B).
- **Cảnh báo `remove the "web" string from the platforms array`**: chưa cài gói web — chạy `npx expo install react-dom react-native-web @expo/metro-runtime` rồi chạy `npx expo start --web`.
- **Dòng vàng `An update for expo is available: 58.0.x -> ~58.1.x`**: chỉ là thông báo bản vá nhỏ trong cùng SDK 58, không phải lỗi lệch phiên bản.
- **Tệp `snack/App.js`**: không ảnh hưởng khi chạy trong VS Code/Expo Go vì `index.js` chỉ nạp `App.js` ở thư mục gốc. Chỉ dùng để dán nhanh lên Expo Snack; có thể xóa trước khi nộp GitHub cho gọn.

- Repository: https://github.com/TEN-GITHUB/th01-notes
- **Môi trường kiểm thử**: Ghi rõ điện thoại Android/iOS và phiên bản Expo Go (SDK 58) đã chạy thử.

## Tự kiểm thử
- Tạo hai ghi chú khác nhau và hiển thị trong danh sách: **CHƯA THỬ**
- Chạm từng ghi chú để mở đúng nội dung chi tiết: **CHƯA THỬ**
- Sửa tiêu đề/nội dung và kiểm tra danh sách cập nhật: **CHƯA THỬ**
- Kiểm tra báo lỗi khi để trống tiêu đề: **CHƯA THỬ**
- Thử xóa hết ghi chú và kiểm tra trên màn hình nhỏ: **CHƯA THỬ**

## Sử dụng AI trên PLAI & Prompt Cards (PC1–PC5)
> Tuân thủ lưu ý giảng viên: chỉ tham khảo giáo trình và hỏi AI trong hệ thống **PLAI** (không dùng AI bên ngoài làm sai lệch đánh giá), hoàn thành đầy đủ cả 5 thẻ PC1–PC5 cho mỗi bài.

- **PC1 — Hiểu bài**: CHƯA ĐÁNH DẤU
- **PC2 — Chọn cách làm**: CHƯA ĐÁNH DẤU
- **PC3 — Hỗ trợ viết mã**: CHƯA ĐÁNH DẤU
- **PC4 — Gỡ lỗi và rà soát**: CHƯA ĐÁNH DẤU
- **PC5 — Tự kiểm thử**: CHƯA ĐÁNH DẤU

### Ghi chú quá trình học với PLAI
- Em đã hỏi PLAI cách truyền đúng id ghi chú từ NotesListScreen sang NoteDetailScreen khi nhấn NoteCard, sau đó tự sửa hàm xử lý onSelectNote và kiểm tra lại với 2 ghi chú khác nhau.
