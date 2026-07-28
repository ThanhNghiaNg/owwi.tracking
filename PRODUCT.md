# Nhịp — Product & UX specification

## Product promise

Ghi một hoạt động trong ≤2 giây sau khi quen; xem trạng thái hiện tại trong ≤3 giây. Dữ liệu thuộc về người dùng và hoạt động offline.

## Primary user

Người bận rộn muốn theo dõi vài thói quen hoặc hoạt động quan trọng mà không phải quản trị một hệ thống phức tạp.

## Jobs to be done

- Khi vừa hoàn thành một hoạt động, tôi muốn ghi lại ngay mà không ngắt nhịp.
- Khi mở app, tôi muốn biết hôm nay còn thiếu gì.
- Cuối tuần/tháng/năm, tôi muốn thấy tính đều đặn và xu hướng thay vì bảng số liệu dày đặc.

## Information architecture

- **Hôm nay:** trạng thái tổng, quick capture, từng mục tiêu, nhịp 7 ngày.
- **Tuần:** tổng hợp tuần hiện tại và điều hướng kỳ.
- **Tháng:** tín hiệu trung hạn, hạn chế nhiễu từng ngày.
- **Năm:** xu hướng dài hơn; không dùng calendar heatmap quá nhỏ trên mobile.
- **Ghi nhanh:** bottom sheet luôn trong tầm ngón cái.
- **Quản lý:** định nghĩa, mục tiêu, archive và dữ liệu.

## Interaction budget

- Mở app → trạng thái: 0 thao tác, nội dung above the fold.
- Ghi hoạt động phổ biến: 1 tap trực tiếp trên Today.
- Ghi từ mọi view: FAB + activity = 2 taps.
- Hoàn tác: 1 tap trên snackbar.
- Chuyển kỳ: 1 tap; về hiện tại: 1 tap.

## Design principles

1. Action before analysis.
2. Progressive summarization: day is actionable; longer periods become increasingly aggregated.
3. Calm, trustworthy visual hierarchy; color identifies activities rather than decorates screens.
4. Every primary target is ≥44px; keyboard focus remains visible.
5. No streak-shame. Misses are information, not punishment.

## Data model

- `Activity`: id, name, icon, color, unit, target, cadence, archived.
- `Log`: id, activityId, value, timestamp, optional note.
- IndexedDB is the MVP source of truth.

## Future sync path

Keep UUIDs and immutable log IDs. Add account/device metadata, `updatedAt`, tombstones, and an outbox. Sync via append-first API; resolve activity-definition conflicts using revision/version while retaining logs. Encryption and explicit export remain requirements.
