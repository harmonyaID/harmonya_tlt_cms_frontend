# Report: param `delete...` pada form edit

Tanggal: 29 Desember 2026
Branch: `feat/all`

## Ringkasan

Saat **edit**, relasi yang sebelumnya tersimpan lalu dihapus dari form sekarang dikirim
lewat param `delete...Ids` (array id), dan daftar yang dikosongkan seluruhnya dikirim
lewat flag `delete... : 0 | 1`.

Param ini hanya dikirim pada mode **edit** (`updateWithData`). Pada mode add tidak
dikirim.

## Cara kerja

1. Saat detail dimuat ke form edit, id yang sudah tersimpan dicatat sebagai "data awal".
2. Saat Submit, data awal dibandingkan dengan isi form saat itu:
   - id yang ada di data awal tapi sudah tidak ada di form masuk ke `delete...Ids`;
   - id yang dihapus lalu dipilih lagi **tidak** masuk ke `delete...Ids`;
   - item baru (belum punya id) tidak pernah masuk ke `delete...Ids`.
3. Flag `0 | 1` bernilai `1` hanya kalau daftar itu **berisi** saat form dibuka dan
   **kosong** saat Submit. Selain itu `0`.

Karena dihitung saat Submit, handler hapus yang sudah ada di tiap form tidak diubah.

Form dikirim sebagai `multipart/form-data`, jadi bentuk di request:

```
deleteTagIds[] = 2
deleteAddressIds[] = 10
deleteWhyYoullLoveThis = 1
```

Array `delete...Ids` yang kosong **tidak ikut terkirim** (multipart tidak bisa membawa
array kosong). Flag `0 | 1` selalu terkirim saat edit.

## Param per modul

### 1. Boat (`src/page/boat`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deleteCustomInformationIds` | `id` tiap item `customInformations` dari detail | `id` item `customInformations` di form |
| `deleteSchedule` | `schedule` dari detail | `schedule` di form |

Tidak diubah: `deletePhotoIds`, `deletePromoPhotoIds`, `deletePriceFileIds`.

### 2. Property (`src/page/property`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deleteRoomIds` | (sudah ada, tidak diubah) | |
| `deleteAmenityIds` | `amenities` dari detail | `amenityIds` di form |
| `deleteTagIds` | `tags` dari detail | `tagIds` di form |
| `deleteExperienceIds` | `experiences` dari detail | `experiences` di form |
| `deleteFeatureIds` | `featureId` tiap `features` dari detail | `featureId` tiap `features` di form |
| `deleteAddressIds` | `id` tiap `addresses` dari detail | `id` tiap `addresses` di form |
| `deleteDescriptionIds` | `id` tiap `descriptions` dari detail | `id` tiap `descriptions` di form |
| `deleteWhyYoullLoveThis` | `whyYoullLoveThis` dari detail | `whyYoullLoveThis` di form |

### 3. Property Variant (`src/page/propertyVariant`)

Sama dengan Property, tanpa `deleteExperienceIds`:
`deleteRoomIds` (sudah ada), `deleteAmenityIds`, `deleteTagIds`, `deleteFeatureIds`,
`deleteAddressIds`, `deleteDescriptionIds`, `deleteWhyYoullLoveThis`.

### 4. Experience (`src/page/contentExperience`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deletePhotoIds`, `deleteCatalogIds` | (sudah ada, tidak diubah) | |
| `deleteTagIds` | `tags` dari detail | `tagIds` di form |

### 5. Experience Area (`src/page/experienceArea`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deleteTagIds` | `tagIds` hasil mapping detail | `tagIds` di form |
| `deleteExperienceSection1Ids` | `experienceSection1Ids` hasil mapping detail | `experienceSection1Ids` di form |
| `deleteExperienceSection2Ids` | `experienceSection2Ids` hasil mapping detail | `experienceSection2Ids` di form |
| `deletePropertyIds` | `propertyIds` hasil mapping detail | `propertyIds` di form |
| `deleteBlogIds` | `blogIds` hasil mapping detail | `blogIds` di form |
| `deleteCustomInformations` | `customInformations` dari detail | `customInformations` di form |

### 6. Experience Type (`src/page/experienceType`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deleteBlogIds` | `blogs` dari detail | `blogIds` di form |

### 7. Blog (`src/page/contentBlog`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deleteCategoryIds` | `categories` dari detail | `categoryIds` di form |
| `deleteTagIds` | `tags` dari detail | `tagIds` di form |
| `deletePropertyIds` | `properties` dari detail | `propertyIds` di form |
| `deleteAffiliateIds` | `affiliates` dari detail | `affiliateIds` di form |

### 8. Offer (`src/page/contentOffer`)

| Param | Sumber data awal | Dibandingkan dengan |
| --- | --- | --- |
| `deletePropertyIds` | `properties` dari detail | `propertyIds` di form |
| `deleteTagIds` | `tags` dari detail | `tagIds` di form |
| `deleteCategoryIds` | `categories` dari detail | `categoryIds` di form |

## File yang berubah

Baru:

- `src/helper/deletedIds.helper.ts` — `pickIds`, `getDeletedIds`, `getDeleteAllFlag`

Diubah:

- `src/page/boat/hook/useBoatMainForm.hook.ts`
- `src/page/property/hook/usePropertyMainForm.hook.ts`
- `src/page/property/param/propertyMainForm.param.ts`
- `src/page/propertyVariant/hook/usePropertyMainForm.hook.ts`
- `src/page/propertyVariant/param/propertyMainForm.param.ts`
- `src/page/contentExperience/hook/useContentExMainForm.hook.ts`
- `src/page/experienceArea/hook/useExpAreaMainForm.hook.ts`
- `src/page/experienceType/hook/useExpTypeMainForm.hook.ts`
- `src/page/contentBlog/hook/useContentBlogMainForm.hook.ts`
- `src/page/contentOffer/hook/useContentOfferMainForm.hook.ts`

Tidak ada file tampilan (`.tsx`) yang diubah.

## Perubahan pendukung (di luar daftar param, tapi diperlukan)

Tiga hal ini bukan param baru, tapi tanpa ini param di atas tidak bisa dihitung dengan
benar:

1. **Property & Property Variant: `id` pada `addresses` dan `descriptions` ikut disimpan
   di form dan ikut terkirim** (`addresses[0][id]`, `descriptions[0][id]`), sama seperti
   `rooms` yang sudah begitu. Sebelumnya `id` dibuang saat mapping, sehingga tidak
   mungkin tahu address/description mana yang dihapus.
2. **Property Variant, mode add dari Property Parent: `id` pada `addresses` dan
   `descriptions` dibuang**, sama seperti `rooms`. Id itu milik property parent, bukan
   milik variant baru.
3. **Experience Area: `blogIds`, `experienceSection1Ids`, `experienceSection2Ids` diisi
   dari object di detail (`blogs`, `experienceSection1`, `experienceSection2`) kalau
   respons tidak membawa daftar id-nya.** Kalau respons sudah membawa daftar id,
   daftar itu tetap yang dipakai (perilaku lama).

## Yang perlu dipastikan dengan backend

- **Boat `deleteCustomInformationIds`** hanya berisi `id` item level atas
  (`customInformations[i].id`). `id` dari item di dalam grup
  (`customInformations[i].customInformations[j].id`) tidak dimasukkan, karena bisa jadi
  itu tabel berbeda.
- **Property/Variant `addresses[i][id]` dan `descriptions[i][id]`** sekarang terkirim.
  Backend perlu memakainya untuk update, bukan membuat data baru.
- **Blog** masih mengirim `propertyIds`, `tagIds`, `categoryIds`, `affiliateIds` sebagai
  string kosong saat daftar dikosongkan (perilaku lama, tidak diubah). Sekarang
  `delete...Ids` ikut terkirim bersamaan.
- **Property `experiences`**: array kosong tidak terkirim di multipart. Penghapusan
  sekarang disampaikan lewat `deleteExperienceIds`.

## Pengujian

Yang sudah dijalankan:

| Pengujian | Hasil |
| --- | --- |
| Type-check (`tsc --noEmit`) seluruh project | 0 error |
| Build produksi (`vite build`) | berhasil |
| ESLint pada file yang diubah | 0 error, 7 warning urutan import yang sudah ada sebelum perubahan ini |
| Prettier pada file yang diubah | bersih |
| Tes fungsi helper (16 kasus) | 16 lulus |
| Tes bentuk request multipart memakai `axios.toFormData` asli | sesuai (lihat di bawah) |

Kasus helper yang dites: tidak ada yang dihapus; satu dihapus; semua dihapus; item baru
ditambahkan; dihapus lalu dipilih lagi; id string vs angka (`'1'` dan `1`); daftar
berisi object dengan dan tanpa `id`; mode add (tidak ada data awal); id ganda; flag
`0 | 1` untuk daftar yang dikosongkan, masih berisi, dan memang kosong sejak awal.

Hasil tes bentuk request (contoh edit property: tag 2 dihapus, address 10 dihapus dan
satu address baru ditambah, feature 8 dihapus, amenities tidak berubah, why you'll love
this dikosongkan):

```
tagIds[] = 1
tagIds[] = 3
addresses[0][id] = 11
addresses[0][address] = kept
addresses[1][address] = new
deleteRoomIds[] = 7
deleteTagIds[] = 2
deleteAddressIds[] = 10
deleteFeatureIds[] = 8
deleteWhyYoullLoveThis = 1
```

`deleteAmenityIds` tidak muncul karena tidak ada amenity yang dihapus (array kosong).

**Yang belum diuji:** form di browser dan request ke API sungguhan. Saya tidak punya
akses login ke CMS maupun API dari lingkungan ini, jadi kedelapan form perlu dicoba
manual: buka edit, hapus satu relasi, Submit, lalu cek payload di tab Network dan
hasilnya di halaman detail.

## Catatan: class `wp-image`

Tidak ada perubahan dari saya. Class `wp-image` milik halaman login sudah diganti
menjadi `wp-image-auth` di commit `993b1c0` (`fix: css wp-image`). Setelah commit itu
tidak ada lagi CSS di project yang menyasar `.wp-image`, jadi `<figure class="wp-image">`
dari text editor tidak lagi mendapat background image, baik di preview detail Blog
maupun preview detail lain (semuanya memakai CSS global yang sama).

## Rollback (jaga-jaga)

Semua perubahan report ini ada di **satu commit**: `26c1752` (`fix: remove file array`)
pada branch `feat/all`. Commit sebelumnya (kondisi aman): `993b1c0` (`fix: css wp-image`).

### Prompt siap pakai (tempel ke Claude Code)

**A. Balikkan semuanya**

```text
Balikkan semua perubahan param `delete...` dari report
report/2026-12-29-delete-params.md. Perubahannya ada di commit 26c1752
(branch feat/all). Commit itu juga menambahkan folder report/, jadi JANGAN pakai
`git revert` mentah (report ikut terhapus). Kembalikan 10 file di tabel
"File per modul" ke kondisi commit 993b1c0 dengan `git checkout 993b1c0 -- <file>`
dan hapus src/helper/deletedIds.helper.ts. Jangan reset --hard, jangan force
push. Kalau file yang sama sudah berubah lagi setelah commit itu, jangan
di-checkout, tapi buang manual hanya bagian delete params (refSaved,
_handleDeleteParams, import deletedIds.helper, `id` pada addresses
dan descriptions) dan pertahankan perubahan lain. Folder report/ jangan dihapus.
Setelah itu jalankan `npx tsc --noEmit -p .` dan `npx vite build`, lalu
laporkan hasilnya. Jangan ubah apa pun selain itu dan jangan push.
```

**B. Balikkan satu modul saja** (ganti `<MODUL>` dengan nomor/nama modul di report)

```text
Baca report/2026-12-29-delete-params.md. Balikkan perubahan param `delete...`
hanya untuk modul <MODUL> ke kondisi commit 993b1c0, modul lain jangan disentuh.
Ambil isi file modul itu dari 993b1c0 (`git checkout 993b1c0 -- <file>`), tapi
kalau file itu sudah punya perubahan lain setelah 26c1752, buang bagian delete
params saja secara manual. `src/helper/deletedIds.helper.ts` jangan dihapus
selama masih dipakai modul lain. Jalankan `npx tsc --noEmit -p .` lalu laporkan.
Jangan commit dan jangan push.
```

**C. Matikan satu param saja** (kalau backend menolak satu param tertentu)

```text
Baca report/2026-12-29-delete-params.md. Hentikan pengiriman param <NAMA_PARAM>
pada modul <MODUL> saja, param lain tetap dikirim. Jangan ubah yang lain.
Jalankan `npx tsc --noEmit -p .` lalu laporkan. Jangan commit dan jangan push.
```

### Perintah manual (tanpa Claude)

```bash
# balikkan semuanya ke kondisi sebelum perubahan (folder report/ tetap ada)
git checkout 993b1c0 -- \
  src/page/boat/hook/useBoatMainForm.hook.ts \
  src/page/property/hook/usePropertyMainForm.hook.ts \
  src/page/property/param/propertyMainForm.param.ts \
  src/page/propertyVariant/hook/usePropertyMainForm.hook.ts \
  src/page/propertyVariant/param/propertyMainForm.param.ts \
  src/page/contentExperience/hook/useContentExMainForm.hook.ts \
  src/page/experienceArea/hook/useExpAreaMainForm.hook.ts \
  src/page/experienceType/hook/useExpTypeMainForm.hook.ts \
  src/page/contentBlog/hook/useContentBlogMainForm.hook.ts \
  src/page/contentOffer/hook/useContentOfferMainForm.hook.ts
git rm src/helper/deletedIds.helper.ts
npx tsc --noEmit -p .
git commit -m "revert: delete params"

# atau balikkan satu file saja
git checkout 993b1c0 -- src/page/boat/hook/useBoatMainForm.hook.ts
```

Jangan pakai `git revert 26c1752` langsung: commit itu juga berisi folder `report/`,
jadi report ini ikut terhapus. Perintah di atas hanya aman selama 10 file itu belum
diubah lagi setelah `26c1752`; kalau sudah, pakai prompt A.

File per modul untuk rollback sebagian:

| Modul | File |
| --- | --- |
| Boat | `src/page/boat/hook/useBoatMainForm.hook.ts` |
| Property | `src/page/property/hook/usePropertyMainForm.hook.ts`, `src/page/property/param/propertyMainForm.param.ts` |
| Property Variant | `src/page/propertyVariant/hook/usePropertyMainForm.hook.ts`, `src/page/propertyVariant/param/propertyMainForm.param.ts` |
| Experience | `src/page/contentExperience/hook/useContentExMainForm.hook.ts` |
| Experience Area | `src/page/experienceArea/hook/useExpAreaMainForm.hook.ts` |
| Experience Type | `src/page/experienceType/hook/useExpTypeMainForm.hook.ts` |
| Blog | `src/page/contentBlog/hook/useContentBlogMainForm.hook.ts` |
| Offer | `src/page/contentOffer/hook/useContentOfferMainForm.hook.ts` |
| Bersama (semua modul) | `src/helper/deletedIds.helper.ts` |

Catatan: Property dan Property Variant sekarang mengirim `id` pada `addresses` dan
`descriptions`. Kalau backend sudah menyesuaikan diri dengan itu, rollback frontend
perlu dikabari ke backend juga.
