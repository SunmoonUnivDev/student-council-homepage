import type { GlobalConfig } from 'payload';
import { COUNCIL, editedBy, globalAccess, hiddenFromOthers, ILLUSTRATIONS, link } from './shared';

export const Council: GlobalConfig = {
  slug: 'council',
  label: '총학생회 정보',
  admin: {
    group: COUNCIL,
    hidden: hiddenFromOthers,
    hideAPIURL: true,
    description: '조직도, 연락처, 공식 링크입니다. 집행부가 바뀌면 여기부터 고칩니다.',
  },
  access: globalAccess,
  versions: { max: 30 },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: '조직도',
          fields: [
            {
              name: 'leaders',
              label: '회장단',
              labels: { singular: '사람', plural: '사람' },
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'role', label: '직책', type: 'text', required: true },
                    { name: 'name', label: '이름', type: 'text', admin: { description: '비우면 「확인 후 공개」로 나옵니다.' } },
                  ],
                },
              ],
            },
            {
              name: 'departments',
              label: '부서',
              labels: { singular: '부서', plural: '부서' },
              type: 'array',
              admin: { description: '총학생회 회칙 제18조와 맞춰 주세요.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', label: '이름', type: 'text', required: true, admin: { width: '30%' } },
                    { name: 'duty', label: '하는 일', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '연락처와 링크',
          fields: [
            { name: 'location', label: '찾아오시는 길', type: 'text', admin: { description: '연락처는 비우면 「확인 후 공개」로 나옵니다.' } },
            {
              type: 'row',
              fields: [
                { name: 'phone', label: '전화', type: 'text' },
                { name: 'email', label: '이메일', type: 'email' },
                { name: 'hours', label: '운영 시간', type: 'text' },
              ],
            },
            link('instagram', '공식 인스타그램', { required: true }),
            link('partnerInstagram', '제휴 인스타그램', { required: true }),
            link('kakao', '카카오톡 채널', { required: true }),
            link('linktree', '링크 모음', { required: true }),
            link('partnerMap', '제휴 네이버 지도', { required: true }),
          ],
        },
        {
          label: '그 밖의 활동',
          description: '공약 이행 화면 아래쪽에 나옵니다. 세부 사업 개수에는 들어가지 않습니다.',
          fields: [
            {
              name: 'activities',
              label: '활동',
              labels: { singular: '활동', plural: '활동' },
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', label: '이름', type: 'text', required: true },
                    { name: 'art', label: '그림', type: 'select', required: true, options: ILLUSTRATIONS },
                  ],
                },
                { name: 'note', label: '설명', type: 'text', required: true },
                {
                  name: 'links',
                  label: '링크',
                  labels: { singular: '링크', plural: '링크' },
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label', label: '이름', type: 'text', required: true, admin: { width: '35%' } },
                        link('href', '주소', { required: true, admin: { width: '65%' } }),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '회칙 파일',
          fields: [
            {
              name: 'bylawsFile',
              label: '회칙 원문 PDF',
              type: 'upload',
              relationTo: 'media',
              filterOptions: { mimeType: { equals: 'application/pdf' } },
              admin: { description: '학생회칙 화면의 「원문 PDF 받기」로 연결됩니다.' },
            },
          ],
        },
      ],
    },
    editedBy,
  ],
};
