import { useState, useEffect } from 'react';
import { usersAPI } from '../api/users';
import { Users as UsersIcon, Mail, Phone, Globe, ArrowUpDown } from 'lucide-react';
import Card from '../components/ui/Card';
import Loading from '../components/ui/Loading';
import ErrorState from '../components/ui/ErrorState';
import SearchBar from '../components/ui/SearchBar';
import Pagination from '../components/ui/Pagination';
import Modal from '../components/ui/Modal';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;
  
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getUsers();
      setUsers(data);
      setFilteredUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Search and sort
  useEffect(() => {
    let result = [...users];
    
    // Search
    if (searchQuery) {
      result = usersAPI.searchUsers(result, searchQuery);
    }
    
    // Sort
    result = usersAPI.sortUsers(result, sortOrder);
    
    setFilteredUsers(result);
    setCurrentPage(1);
  }, [searchQuery, sortOrder, users]);

  // Pagination
  const paginatedData = usersAPI.paginateUsers(filteredUsers, currentPage, perPage);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  if (loading) return <Loading text="Loading users..." />;
  if (error) return <ErrorState message={error} onRetry={fetchUsers} />;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Users Management</h1>
        <p className="text-gray-400">Manage and view all users from JSONPlaceholder API</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name, email or username..."
          className="flex-1"
        />
        
        <button
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="flex items-center gap-2 px-6 py-3 bg-dark-card hover:bg-dark-lighter rounded-lg transition-all"
        >
          <ArrowUpDown className="w-5 h-5" />
          <span>Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-2xl font-bold text-white">{filteredUsers.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Email Verified</p>
              <p className="text-2xl font-bold text-white">{filteredUsers.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Companies</p>
              <p className="text-2xl font-bold text-white">
                {new Set(filteredUsers.map(u => u.company?.name)).size}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Users Grid */}
      {paginatedData.data.length === 0 ? (
        <Card>
          <p className="text-center text-gray-400 py-12">No users found</p>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedData.data.map((user) => (
              <Card key={user.id} hover onClick={() => handleUserClick(user)}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-white mb-1 truncate">
                      {user.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-2 truncate">@{user.username}</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Mail className="w-3 h-3" />
                        <span className="truncate">{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Phone className="w-3 h-3" />
                        <span className="truncate">{user.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={paginatedData.currentPage}
            totalPages={paginatedData.totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* User Detail Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="User Details"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">
                  {selectedUser.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedUser.name}</h3>
                <p className="text-gray-400">@{selectedUser.username}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="text-white">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Phone</p>
                <p className="text-white">{selectedUser.phone}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Website</p>
                <p className="text-white">{selectedUser.website}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Company</p>
                <p className="text-white">{selectedUser.company?.name}</p>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Address</p>
              <p className="text-white">
                {selectedUser.address?.street}, {selectedUser.address?.suite}
                <br />
                {selectedUser.address?.city}, {selectedUser.address?.zipcode}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Users;
