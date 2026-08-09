# Kỹ thuật phần mềm chuyên nghiệp với Claude Code và Codex

**Ngôn ngữ:** Tiếng Việt
**Bản tiếng Anh đã kiểm chứng:** [`PROFESSIONAL_PRACTICE_GUIDE.md`](PROFESSIONAL_PRACTICE_GUIDE.md)
**Kiểm chứng lần cuối:** 2026-08-09

Tài liệu này biến các công cụ lập trình AI thành một quy trình kỹ thuật có thể lặp lại cho việc triển khai tính năng, gỡ lỗi, kiểm thử, rà soát mã, chuyển đổi hệ thống và phát hành. Mục tiêu không phải là tạo ra nhiều mã hơn, mà là tạo ra **kết quả đã được kiểm chứng nhanh hơn**, với ràng buộc rõ ràng, bằng chứng có thể tái tạo, rủi ro được kiểm soát và bài học giúp lần làm việc sau tốt hơn.

> Giao diện sản phẩm thay đổi thường xuyên. Hãy xem quy trình trong tài liệu này là hợp đồng kỹ thuật ổn định, nhưng luôn kiểm tra lại tài liệu của nhà cung cấp trước khi chuẩn hóa lệnh, quyền hạn, cơ chế tự động hóa hoặc quy trình triển khai.

## Những điểm đã được cải thiện sau khi kiểm chứng

| Chủ đề trong bản nháp | Kết quả kiểm chứng | Hướng dẫn tốt hơn được áp dụng |
|---|---|---|
| Khởi tạo dự án | Cả hai sản phẩm hiện đều có `/init`: Claude Code tạo `CLAUDE.md`; Codex tạo khung `AGENTS.md`. | Chỉ dùng `/init` làm điểm bắt đầu, sau đó bổ sung lệnh thật của dự án, ranh giới kiến trúc và quy tắc rà soát. |
| Lập kế hoạch | Claude Code có Plan mode; Codex có `/plan` cho công việc nhiều bước. | Chỉ lập kế hoạch khi có độ bất định, nhiều phụ thuộc hoặc chi phí hoàn tác đáng kể. |
| Rà soát mã | `/review` của Codex là luồng rà soát chỉ đọc; Claude Code có `/code-review` và `/review` là bí danh. | Rà soát theo hợp đồng nhiệm vụ và mô hình rủi ro; thay đổi quan trọng vẫn cần người hoặc ngữ cảnh độc lập kiểm tra. |
| Làm việc song song | Claude Code hỗ trợ worktree qua CLI và subagent cô lập bằng worktree. Worktree của Codex được tài liệu hóa cho ứng dụng ChatGPT desktop và thường bắt đầu ở detached `HEAD`. | Mỗi luồng phải có phạm vi không chồng lấn, môi trường riêng, đầu ra rõ ràng và một người chịu trách nhiệm tích hợp. |
| Công việc dài hạn | Codex tách Goal mode và scheduled tasks. Claude tách `/loop` theo phiên, tác vụ desktop và cloud routine. | Chọn cơ chế dựa trên độ bền, trạng thái máy, quyền truy cập tệp cục bộ, quyền hạn và điều kiện dừng. |
| Chỉ dẫn kho mã | Codex đọc phân cấp `AGENTS.md`/`AGENTS.override.md`; chỉ dẫn gần thư mục làm việc hơn có ưu tiên cao hơn. Claude dùng `CLAUDE.md` và rule có phạm vi. | Giữ chỉ dẫn luôn nạp ngắn gọn, có thể kiểm tra; chuyển quy trình dài, ít dùng sang skill. |
| Skill, hook và MCP | Cả hai sản phẩm đều phân biệt chỉ dẫn tái sử dụng, tự động hóa theo sự kiện và kết nối công cụ bên ngoài. | Dùng skill cho phán đoán tái sử dụng, hook/CI cho cưỡng chế tất định, MCP cho quyền truy cập có kiểm soát vào hệ thống ngoài. |
| Kiểm chứng và rà soát | NIST SSDF tách rà soát/phân tích mã với kiểm thử mã thực thi; GitHub hỗ trợ required review và status check. | Không xem câu “trông ổn” của AI là bằng chứng. Lưu lệnh, kết quả, phát hiện rà soát, rủi ro còn lại và cách hoàn tác. |

## Chuẩn làm việc chuyên nghiệp

Một kỹ sư sử dụng AI chuyên nghiệp có thể:

1. Xác định kết quả quan sát được và định nghĩa hoàn thành có thể kiểm tra.
2. Tách biệt dữ kiện, giả định, giả thuyết và quyết định.
3. Chỉ cung cấp ngữ cảnh có thẩm quyền cần thiết cho quyết định tiếp theo.
4. Tái tạo lỗi trước khi sửa mã khi điều kiện cho phép.
5. Thực hiện thay đổi nhỏ nhất nhưng đủ sức bảo vệ các bất biến đã công bố.
6. Kiểm chứng từ phép thử hẹp, nhanh đến phép thử rộng phù hợp với rủi ro.
7. Dùng một luồng rà soát độc lập cho thay đổi quan trọng.
8. Dừng ở cổng quyền hạn, an toàn, độ bất định hoặc phê duyệt kinh doanh.
9. Lưu bằng chứng, rủi ro còn lại và đường hoàn tác.
10. Chuyển bài học lặp lại thành chỉ dẫn, test, skill, hook, CI hoặc bộ đánh giá.

Đọc tài liệu tạo ra nhận thức. Luyện tập lặp lại với bằng chứng đo được mới tạo ra năng lực.

## Thang trưởng thành dựa trên bằng chứng

| Cấp độ | Hành vi quan sát được | Bằng chứng để tiến cấp |
|---|---|---|
| L1 — Người dùng đầu ra | Yêu cầu kết quả và đánh giá chủ yếu bằng vẻ ngoài. | Một bản mô tả nhiệm vụ có kết quả quan sát được và phép kiểm tra có thể chạy. |
| L2 — Người định nghĩa nhiệm vụ | Cung cấp ngữ cảnh, ràng buộc, ví dụ và định nghĩa hoàn thành. | Ba nhiệm vụ hoàn tất với prompt lặp lại được và bằng chứng kiểm chứng được lưu. |
| L3 — Người vận hành quy trình | Dùng chỉ dẫn kho mã, kế hoạch theo rủi ro, test và rà soát. | Quy trình nhất quán, ít trôi phạm vi và có ghi rủi ro còn lại. |
| L4 — Kỹ sư hệ thống tác tử | Xây skill, hook, sandbox, cổng CI và bộ đánh giá. | Tự động hóa bắt được lỗi đã biết mà không che lỗi hay bỏ qua phê duyệt. |
| L5 — Người vận hành danh mục | Phân luồng theo rủi ro và đo kết quả qua nhiều nhiệm vụ. | Dữ liệu xu hướng cho thấy thông lượng đã kiểm chứng tăng, lỗi lọt giảm và dừng an toàn chính xác. |

Không tự nhận cấp độ chỉ vì quen lệnh. Hãy tiến cấp bằng kết quả đã ghi nhận.

## Vòng lặp kỹ thuật có kiểm soát rủi ro

```mermaid
flowchart TD
    A["Xác định kết quả, phạm vi, bất biến, rủi ro và tiêu chí xong"] --> B["Đọc kho mã và nguồn có thẩm quyền"]
    B --> C{"Lỗi hay tính năng?"}
    C -- "Lỗi" --> D["Tái tạo lỗi và xếp hạng giả thuyết"]
    C -- "Tính năng" --> E["Lập bản đồ giao diện, trường hợp biên và rủi ro chuyển đổi"]
    D --> F["Chọn thay đổi nhỏ nhất có khả năng phân biệt nguyên nhân"]
    E --> F
    F --> G["Chạy kiểm tra tập trung"]
    G --> H{"Kiểm tra tập trung đạt?"}
    H -- "Không" --> D
    H -- "Có" --> I["Chạy kiểm chứng rộng theo mức rủi ro"]
    I --> J["Rà soát mới theo hợp đồng nhiệm vụ"]
    J --> K{"Đủ bằng chứng và rủi ro chấp nhận được?"}
    K -- "Chưa: cần sửa" --> F
    K -- "Chưa: cần phê duyệt" --> L["Cổng quyết định của con người"]
    L -- "Duyệt" --> M["Stage, triển khai hoặc merge với phương án hoàn tác"]
    L -- "Từ chối" --> N["Dừng an toàn và giữ nguyên trạng thái hữu ích"]
    K -- "Đủ" --> M
    M --> O["Smoke test, giám sát, lưu bằng chứng và bài học"]
```

### 1. Xác định hợp đồng nhiệm vụ

Ghi rõ:

- Kết quả: điều người dùng hoặc hệ thống có thể quan sát.
- Phạm vi: tệp, thành phần, môi trường và hành động được bao gồm hoặc loại trừ.
- Bất biến: hành vi, API, tương thích, độ trễ, an toàn và dữ liệu phải được giữ nguyên.
- Vector chấp nhận: kiểm tra hành vi, tự động, bảo mật, hiệu năng, vận hành và tài liệu.
- Cổng con người: triển khai, phá hủy dữ liệu, truy cập bí mật, chi tiêu, cấp nguồn phần cứng hoặc chuyển đổi không thể đảo ngược.
- Hoàn tác: cách khôi phục dịch vụ hoặc trạng thái khi kiểm chứng thất bại.

Bắt đầu từ [`templates/PROFESSIONAL_TASK_BRIEF.md`](templates/PROFESSIONAL_TASK_BRIEF.md).

### 2. Khảo sát trước khi chỉnh sửa

Đọc chỉ dẫn kho mã, manifest phụ thuộc, module liên quan, test, log, ghi chú kiến trúc, cấu hình triển khai và—nếu có—sơ đồ mạch, datasheet. Yêu cầu tác tử gắn nhãn mỗi nhận định quan trọng là dữ kiện quan sát được, giả định hoặc câu hỏi chưa giải quyết.

### 3. Tái tạo lỗi hoặc mô hình hóa thay đổi

Với lỗi, tạo ca tái hiện nhỏ nhất nhưng ổn định; xếp hạng giả thuyết theo xác suất, ảnh hưởng và chi phí kiểm tra. Với tính năng, xác định giao diện, bất biến, đường lỗi, nhu cầu chuyển đổi và biên kiểm thử. Kế hoạch chỉ có giá trị khi làm giảm bất định; kế hoạch lặp lại nguyên văn yêu cầu thì không.

### 4. Thực hiện thay đổi nhỏ nhất có thể bảo vệ được

Nêu rõ điều không được thay đổi. Kiểm tra diff để phát hiện chỉnh sửa ngoài phạm vi, nhiễu từ tệp sinh tự động, xác thực bị xóa, fallback âm thầm, thay đổi phụ thuộc và lộ bí mật. Bản vá nhỏ giảm tải rà soát nhưng vẫn phải xử lý nguyên nhân gốc.

### 5. Kiểm chứng theo tầng

Chạy phản hồi nhanh nhất có ích trước, sau đó mở rộng theo rủi ro:

1. Ca tái hiện hoặc unit test tập trung.
2. Kiểm tra type, lint và thành phần bị ảnh hưởng.
3. Integration test hoặc end-to-end test.
4. Kiểm tra bảo mật, hiệu năng, chuyển đổi, mô phỏng hoặc phần cứng khi cần.
5. Build, đóng gói, preview deployment và smoke test.

Lưu chính xác lệnh, môi trường, kết quả và mọi kiểm tra bị bỏ qua. NIST SSDF xem rà soát/phân tích mã và kiểm thử mã thực thi là hai thực hành bổ trợ, không thay thế nhau.

### 6. Rà soát độc lập

Cung cấp cho người rà soát hợp đồng nhiệm vụ, diff, bằng chứng test và mô hình đe dọa hoặc lỗi. Yêu cầu phát hiện được sắp theo mức nghiêm trọng, có kịch bản hỏng cụ thể và tham chiếu tệp/dòng. `/review` của Codex và `/code-review` của Claude Code là các luồng chuyên dụng, nhưng công việc rủi ro cao vẫn phải tuân theo phê duyệt của con người và status check của kho mã.

### 7. Phát hành, quan sát và học

Trước khi merge hoặc triển khai, xác nhận phê duyệt, khả năng hoàn tác, giám sát và người chịu trách nhiệm. Sau phát hành, chạy smoke check, theo dõi telemetry liên quan, ghi rủi ro còn lại và biến lỗi lặp lại thành kiểm soát bền vững.

## Bản đồ tính năng đã kiểm chứng

| Nhu cầu | Claude Code | Codex / ứng dụng ChatGPT desktop | Ghi chú kỹ thuật |
|---|---|---|---|
| Khởi tạo chỉ dẫn | `/init` tạo `CLAUDE.md`; `.claude/rules/` dành cho rule có phạm vi. | `/init` tạo khung `AGENTS.md`; dùng `AGENTS.md` hoặc `AGENTS.override.md` lồng nhau cho phạm vi hẹp hơn. | Nội dung sinh ra chỉ là khung ban đầu. |
| Lập kế hoạch | `/plan` hoặc khởi động bằng `claude --permission-mode plan`. | Nhập `/plan` trong ô soạn thảo. | Chỉ dùng khi phụ thuộc, quyền sở hữu hoặc chi phí hoàn tác đủ lớn. |
| Quản lý ngữ cảnh | `/clear`, `/compact`, `/context`, `/rewind`, `/btw` phục vụ mục đích khác nhau. | Dùng `/compact`, `/side`, task riêng và tài liệu bền vững trong kho mã. | Không phụ thuộc vào lịch sử chat cho quy tắc quan trọng. |
| Rà soát thay đổi | `/code-review`; `/review` là bí danh theo tài liệu hiện tại. | `/review` rà soát thay đổi chưa commit hoặc so với nhánh gốc mà không sửa working tree. | Phải xác định rõ phạm vi rà soát. |
| Cô lập song song | `claude --worktree`; subagent có thể dùng `isolation: worktree`. | Dùng `/worktree` hoặc chọn Worktree trong desktop; các chat song song không nên sửa cùng checkout. | Worktree vẫn chia sẻ metadata Git; phải tách cả quyền sở hữu tệp và trách nhiệm tích hợp. |
| Mục tiêu dài hạn | Dùng mục tiêu có giới hạn, background work hoặc cơ chế lịch phù hợp. | `/goal` giữ mục tiêu liên tục trong chat nhưng không mở rộng quyền. | Luôn có kết quả, ràng buộc, kiểm chứng, ngân sách và điều kiện dừng. |
| Công việc theo lịch | `/loop` theo phiên; desktop task và cloud routine khác nhau về độ bền và truy cập tệp cục bộ. | Scheduled task có thể chạy trong dự án cục bộ hoặc worktree riêng; vẫn bị ràng buộc bởi quyền và trạng thái máy. | Thử prompt tương tác trước và xem kỹ các lần chạy đầu. |
| Quy trình tái sử dụng | Skill. | Skill. | Dùng cho tri thức theo nhu cầu hoặc phán đoán lặp lại. |
| Cưỡng chế tất định | Hook, CI, permission hoặc rule của kho mã. | Hook, CI, sandbox/approval policy hoặc rule của kho mã. | Chỉ dẫn ngôn ngữ tự nhiên không phải ranh giới bảo mật cứng. |
| Hệ thống bên ngoài | MCP server hoặc connector/plugin được hỗ trợ. | MCP server, app hoặc plugin. | Tối thiểu hóa credential và phạm vi công cụ; tách quyền đọc với quyền ghi. |

## Chọn chế độ theo rủi ro

| Dạng nhiệm vụ | Chế độ đề xuất | Bằng chứng tối thiểu |
|---|---|---|
| Chỉnh sửa nhỏ, cục bộ, dễ đảo ngược | Làm trực tiếp sau khảo sát ngắn | Regression/behavior check tập trung và lint/type/build bị ảnh hưởng. |
| Lỗi chưa rõ nguyên nhân | Gỡ lỗi dựa trên bằng chứng | Ca tái hiện ổn định, nhật ký giả thuyết, giải thích nguyên nhân gốc và regression test. |
| Tính năng qua nhiều thành phần | Lập kế hoạch, triển khai theo chặng, rà soát mới | Kiểm tra chấp nhận tại biên thành phần và bằng chứng tích hợp. |
| Chuyển đổi phụ thuộc hoặc dữ liệu | Kế hoạch theo giai đoạn có checkpoint | Ma trận tương thích, diễn tập migration, quan sát được và rollback đã thử. |
| Thay đổi nhạy cảm bảo mật | Quy trình theo threat model, có cổng con người | Kiểm tra bảo mật, rà soát độc lập, quyền tối thiểu và bằng chứng audit. |
| Firmware, FPGA hoặc phần cứng | Mô phỏng trước, xác thực phòng lab có kiểm soát sau | Giới hạn an toàn, đo lường, khôi phục và quyền rõ ràng trước khi cấp nguồn. |
| Công việc nền lặp lại | Chỉ lên lịch sau khi thử tương tác | Tính lặp an toàn, ngân sách retry/thời gian, điều kiện dừng, thông báo và xem xét các lần đầu. |

## Mười kỹ năng cần luyện có chủ đích

1. **Định nghĩa hợp đồng trước** — Chuyển yêu cầu mơ hồ thành kết quả, ràng buộc, bất biến, phép kiểm tra và cổng phê duyệt. Bằng chứng: kỹ sư khác tự quyết định đạt/trượt được.
2. **Gỡ lỗi bằng giả thuyết** — Xếp hạng nguyên nhân và chạy phép thử rẻ nhất có thể phân biệt chúng. Bằng chứng: regression test thất bại trên mã cũ và đạt trên bản sửa.
3. **Kỹ thuật ngữ cảnh** — Giữ quy tắc ổn định trong chỉ dẫn kho mã, chỉ nạp bằng chứng theo nhiệm vụ khi cần. Bằng chứng: task mới tuân đúng quy trình mà không cần giải thích dài.
4. **Chia nhiệm vụ theo rủi ro** — Tách tại các ranh giới có thể kiểm chứng độc lập. Bằng chứng: diff nhỏ hơn, vòng review ngắn hơn và ít lần chạy bỏ dở.
5. **Thiết kế chỉ dẫn kho mã** — Lưu lệnh thật, ranh giới kiến trúc, hành động cấm và rule review trong `AGENTS.md` hoặc `CLAUDE.md`. Bằng chứng: tác tử tự tìm và chạy đúng kiểm tra.
6. **Tách người viết và người rà soát** — Dùng ngữ cảnh mới hoặc người đủ năng lực với hợp đồng gốc và bằng chứng thô. Bằng chứng: phát hiện lỗi cụ thể hoặc xác nhận rủi ro cụ thể, không chỉ bình luận phong cách.
7. **Song song an toàn** — Dùng worktree/môi trường riêng, quyền sở hữu không chồng lấn và một người tích hợp. Bằng chứng: không có race trên tệp, xung đột ẩn hoặc worktree bị bỏ quên.
8. **Chọn đúng cơ chế mở rộng** — Skill cho quy trình; hook/CI cho cưỡng chế; MCP/app cho hệ thống ngoài. Bằng chứng: hành vi quan sát được, quyền giới hạn và dễ kiểm tra hơn prompt tự do.
9. **Bộ đánh giá và retrospective** — Chạy lại ca đại diện sau khi đổi prompt, model, chỉ dẫn hoặc harness. Bằng chứng: quyết định dựa trên kết quả đo, không dựa trên cảm giác.
10. **Tự động hóa có giới hạn** — Đặt ngân sách thời gian, công cụ, chi phí, retry, quyền và lỗi. Bằng chứng: hệ thống dừng an toàn, giữ trạng thái hữu ích và giải thích lý do dừng.

## Chương trình luyện tập sáu tuần

| Tuần | Trọng tâm | Sản phẩm bắt buộc | Điều kiện hoàn thành |
|---|---|---|---|
| 1 | Hợp đồng và kiểm chứng | Ba task brief có vector chấp nhận. | Đồng nghiệp chạy được từng kiểm tra mà không hỏi thêm. |
| 2 | Gỡ lỗi và ngữ cảnh | Hai lỗi có ca tái hiện, giả thuyết và regression test. | Phân biệt rõ nguyên nhân gốc với triệu chứng. |
| 3 | Chỉ dẫn kho mã | Cải thiện `AGENTS.md` và/hoặc `CLAUDE.md`; thử với task mới. | Tự động tìm được đúng lệnh và ranh giới. |
| 4 | Rà soát và cô lập | Một bài writer/reviewer và một bài worktree. | Phát hiện đã xử lý; người tích hợp rõ ràng. |
| 5 | Kỹ thuật harness | Thêm một skill tập trung hoặc hook tất định và bộ đánh giá nhỏ. | Kiểm soát kích hoạt đúng và không che lỗi. |
| 6 | Công việc dài hạn có kiểm soát | Chạy một goal hoặc scheduled task đầu-cuối có giới hạn. | Ghi đủ ngân sách, hành vi dừng, bằng chứng và retrospective. |

Ưu tiên công việc thật trong kho mã. Chỉ tăng mức tự chủ sau khi các nhiệm vụ nhỏ liên tục hoàn thành với bằng chứng đầy đủ.

## Bảng đo lường

Theo dõi tại [`test-set/professional-practice-scorecard.csv`](test-set/professional-practice-scorecard.csv).

| Chỉ số | Định nghĩa | Hướng mong muốn |
|---|---|---|
| Thời gian đến kết quả đã kiểm chứng | Số phút từ lúc chấp nhận hợp đồng đến khi hoàn thành có bằng chứng. | Giảm nhưng không hạ chất lượng kiểm tra. |
| Tỷ lệ đạt ngay lần đầu | Nhiệm vụ đạt toàn bộ kiểm tra ở bản nộp đầu / nhiệm vụ hoàn tất. | Tăng. |
| Sửa đổi của con người | Sửa đổi quan trọng sau khi tác tử tuyên bố hoàn thành. | Giảm. |
| Độ đầy đủ bằng chứng | Trường bằng chứng đã điền / trường bắt buộc. | Tiến tới 100%. |
| Tỷ lệ trôi phạm vi | Nhiệm vụ có thay đổi ngoài phạm vi / nhiệm vụ hoàn tất. | Giảm. |
| Tỷ lệ lỗi lọt | Nhiệm vụ đã chấp nhận nhưng phát hiện lỗi sau đó / nhiệm vụ đã chấp nhận. | Giảm. |
| Tỷ lệ dừng an toàn đúng | Lần dừng đúng tại cổng / tình huống phải dừng. | Tiến tới 100%. |
| Tỷ lệ mã hóa bài học | Bài học lặp lại được chuyển thành kiểm soát bền vững / bài học lặp lại đã nhận diện. | Tăng. |
| Tỷ lệ làm lại | Thời gian sửa công việc AI đáng lẽ tránh được / tổng thời gian. | Giảm. |

Xem xu hướng hằng tuần. Không được cải thiện chỉ số bằng cách âm thầm thu hẹp định nghĩa hoàn thành.

## Prompt triển khai tái sử dụng

```text
Vai trò: Là kỹ sư triển khai cho kho mã này.

Kết quả:
<kết quả người dùng hoặc hệ thống có thể quan sát>

Bằng chứng và ngữ cảnh:
- Đọc AGENTS.md/CLAUDE.md đang có hiệu lực cùng mã, test, log và tài liệu liên quan trước.
- Gắn nhãn dữ kiện quan sát được, giả định và câu hỏi chưa giải quyết.

Ràng buộc:
- Trong phạm vi: <mục>
- Ngoài phạm vi: <mục>
- Phải giữ: <giao diện, hành vi, tương thích, hiệu năng, giới hạn an toàn>
- Cổng con người: dừng trước <triển khai, phá hủy, truy cập bí mật, chi tiêu, thao tác phần cứng>.

Định nghĩa hoàn thành:
- Kiểm tra hành vi: <mệnh đề quan sát được>
- Kiểm tra tự động: <lệnh hoặc bộ test>
- Kiểm tra theo rủi ro: <bảo mật, hiệu năng, migration, phần cứng, vận hành>
- Bằng chứng: tệp đã đổi, lệnh và kết quả, kiểm tra bỏ qua, rủi ro còn lại, ghi chú rollback.

Quy trình:
1. Khảo sát và chỉ tóm tắt kiến trúc liên quan.
2. Với lỗi, tái tạo và xếp hạng giả thuyết; với tính năng, đề xuất kế hoạch có giới hạn nếu cần.
3. Thực hiện thay đổi nhỏ nhất có thể bảo vệ được; tránh chỉnh sửa ngoài phạm vi.
4. Kiểm chứng từ phép thử tập trung đến phép thử rộng theo rủi ro.
5. Rà soát diff theo hợp đồng này và trung thực báo mọi mục chưa đạt.
```

## Prompt rà soát tái sử dụng

```text
Hãy là người rà soát độc lập. Không sửa tệp.

Đầu vào:
- Hợp đồng nhiệm vụ gốc
- Diff hoặc khoảng commit
- Lệnh kiểm chứng và kết quả thô
- Rủi ro còn lại đã biết

Rà soát:
1. Hành vi sai và trường hợp biên bị thiếu
2. Bất biến bị vi phạm hoặc trôi phạm vi
3. Rủi ro bảo mật, riêng tư, đồng thời và mất dữ liệu
4. Test thiếu hoặc yếu
5. Khoảng trống vận hành, migration, quan sát và rollback

Đưa phát hiện lên trước, sắp theo mức nghiêm trọng. Với mỗi phát hiện, nêu:
- tệp và dòng
- kịch bản hỏng cụ thể
- vì sao bằng chứng hiện tại không bắt được
- cách sửa nhỏ nhất hợp lý

Sau đó liệt kê câu hỏi mở và rủi ro còn lại. Nếu không có phát hiện, hãy nói rõ và nêu phần chưa được kiểm chứng.
```

## Checklist hoàn thành

- [ ] Kết quả và định nghĩa hoàn thành có thể quan sát.
- [ ] Phạm vi, bất biến và cổng con người rõ ràng.
- [ ] Dữ kiện và giả định đã tách biệt.
- [ ] Có ca tái hiện lỗi hoặc phân tích biên tính năng.
- [ ] Diff không chứa thay đổi không giải thích được.
- [ ] Đã chạy và lưu kiểm tra tập trung cùng kiểm tra theo rủi ro.
- [ ] Rà soát dùng hợp đồng gốc và bằng chứng thô.
- [ ] Đã ghi rủi ro còn lại, kiểm tra bỏ qua và rollback.
- [ ] Đã đáp ứng phê duyệt merge hoặc triển khai.
- [ ] Bài học lặp lại đã được mã hóa hoặc hoãn có chủ đích với người phụ trách.

## Nguồn có thẩm quyền

### OpenAI / Codex

- [Lệnh slash của Codex](https://learn.chatgpt.com/docs/reference/slash-commands)
- [Prompting và Plan mode của Codex](https://learn.chatgpt.com/docs/prompting)
- [Cách Codex tìm và ưu tiên `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Rà soát mã bằng Codex](https://learn.chatgpt.com/docs/code-review?surface=app)
- [Worktree trong Codex](https://learn.chatgpt.com/docs/environments/git-worktrees)
- [Công việc dài hạn và Goal mode](https://learn.chatgpt.com/docs/long-running-work)
- [Scheduled task trong Codex](https://learn.chatgpt.com/docs/automations)
- [Skill trong Codex](https://learn.chatgpt.com/docs/build-skills)
- [Hook trong Codex](https://learn.chatgpt.com/docs/hooks)
- [MCP trong Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)

### Anthropic / Claude Code

- [Các lệnh Claude Code](https://code.claude.com/docs/en/commands)
- [Quy trình phổ biến và Plan mode](https://code.claude.com/docs/en/common-workflows)
- [Worktree trong Claude Code](https://code.claude.com/docs/en/worktrees)
- [Subagent trong Claude Code](https://code.claude.com/docs/en/sub-agents)
- [Cách chọn cơ chế mở rộng](https://code.claude.com/docs/en/features-overview)
- [Scheduled task trong Claude Code](https://code.claude.com/docs/en/scheduled-tasks)

### Kiểm soát kỹ thuật

- [NIST Secure Software Development Framework (SSDF) 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
- [Tài liệu Git worktree](https://git-scm.com/docs/git-worktree.html)
- [GitHub pull request review](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)
- [GitHub status check](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks)

Mô hình trưởng thành, chương trình luyện tập, chỉ số và vòng lặp nhiệm vụ là phần tổng hợp kỹ thuật từ các nguồn trên, không phải tiêu chuẩn do nhà cung cấp định nghĩa.
