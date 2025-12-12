import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMemos, createMemo, updateMemo, deleteMemo } from '../utils/api';
import styled from 'styled-components';

const MemosContainer = styled.div`
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
`;

const Header = styled.header`
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
`;

const Title = styled.h1`
  color: #333;
  font-size: 24px;
  margin: 0;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
`;

const UserEmail = styled.span`
  color: #666;
  font-size: 14px;
`;

const LogoutButton = styled.button`
  padding: 10px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #c0392b;
  }
`;

const MemoForm = styled.form`
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const FormInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  margin-bottom: 15px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  min-height: 120px;
  resize: vertical;
  margin-bottom: 15px;
  font-family: inherit;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const FormButton = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const MemosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MemoCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  position: relative;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

const MemoTitle = styled.h3`
  color: #333;
  margin-bottom: 10px;
  font-size: 18px;
  word-break: break-word;
`;

const MemoContent = styled.p`
  color: #666;
  margin-bottom: 15px;
  line-height: 1.6;
  word-break: break-word;
  white-space: pre-wrap;
`;

const MemoDate = styled.div`
  color: #999;
  font-size: 12px;
  margin-bottom: 15px;
`;

const MemoActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.8;
  }
`;

const EditButton = styled(ActionButton)`
  background: #3498db;
  color: white;
`;

const DeleteButton = styled(ActionButton)`
  background: #e74c3c;
  color: white;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 18px;
`;

const SearchBox = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SearchLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
  font-size: 14px;
`;

const SearchResults = styled.div`
  margin-top: 10px;
  color: #666;
  font-size: 14px;
`;

function Memos() {
  const { user, logout } = useAuth();
  const [memos, setMemos] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchMemos();
  }, []);

  const fetchMemos = async (search = '') => {
    try {
      setFetching(true);
      const data = await getMemos(search);
      setMemos(data);
    } catch (error) {
      console.error('메모 불러오기 실패:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchMemos(query);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setLoading(true);
    try {
      if (editingId) {
        await updateMemo(editingId, { title, content });
        setEditingId(null);
      } else {
        await createMemo({ title, content });
      }
      setTitle('');
      setContent('');
      fetchMemos();
    } catch (error) {
      console.error('메모 저장 실패:', error);
      const errorMessage = error.response?.data?.message || error.message || '메모 저장에 실패했습니다.';
      alert(`메모 저장 실패: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (memo) => {
    setTitle(memo.title);
    setContent(memo.content);
    setEditingId(memo.id || memo._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    try {
      await deleteMemo(id);
      fetchMemos();
    } catch (error) {
      console.error('메모 삭제 실패:', error);
      alert('메모 삭제에 실패했습니다.');
    }
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
  };

  return (
    <MemosContainer>
      <Header>
        <Title>내 메모</Title>
        <UserInfo>
          <UserEmail>{user?.email}</UserEmail>
          <LogoutButton onClick={logout}>로그아웃</LogoutButton>
        </UserInfo>
      </Header>

      <SearchBox>
        <SearchLabel>메모 검색</SearchLabel>
        <SearchInput
          type="text"
          placeholder="제목 또는 내용으로 검색..."
          value={searchQuery}
          onChange={handleSearch}
        />
        {searchQuery && (
          <SearchResults>
            검색 결과: {memos.length}개의 메모를 찾았습니다.
          </SearchResults>
        )}
      </SearchBox>

      <MemoForm onSubmit={handleSubmit}>
        <FormInput
          type="text"
          placeholder="메모 제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <FormTextarea
          placeholder="메모 내용을 입력하세요..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <div>
          <FormButton type="submit" disabled={loading}>
            {loading ? '저장 중...' : editingId ? '수정하기' : '메모 추가'}
          </FormButton>
          {editingId && (
            <FormButton
              type="button"
              onClick={handleCancel}
              style={{ marginLeft: '10px', background: '#95a5a6' }}
            >
              취소
            </FormButton>
          )}
        </div>
      </MemoForm>

      {fetching ? (
        <EmptyState>로딩 중...</EmptyState>
      ) : memos.length === 0 ? (
        <EmptyState>메모가 없습니다. 첫 메모를 작성해보세요!</EmptyState>
      ) : (
        <MemosGrid>
          {memos.map((memo) => (
            <MemoCard key={memo.id || memo._id}>
              <MemoTitle>{memo.title}</MemoTitle>
              <MemoContent>{memo.content}</MemoContent>
              <MemoDate>
                {new Date(memo.createdAt || memo.created_at).toLocaleString('ko-KR')}
              </MemoDate>
              <MemoActions>
                <EditButton onClick={() => handleEdit(memo)}>수정</EditButton>
                <DeleteButton onClick={() => handleDelete(memo.id || memo._id)}>
                  삭제
                </DeleteButton>
              </MemoActions>
            </MemoCard>
          ))}
        </MemosGrid>
      )}
    </MemosContainer>
  );
}

export default Memos;

