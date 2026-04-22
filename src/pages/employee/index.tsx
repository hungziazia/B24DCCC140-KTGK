import { Table, Button, Input, Popconfirm, Tag } from 'antd';
import { useDispatch, useSelector } from 'umi';
import { useEffect, useState } from 'react';
import EmployeeForm from '@/components/EmployeeForm';

const positionMap: any = {
  dev: 'Developer',
  frontend: 'Frontend Developer',
  backend: 'Backend Developer',
  fullstack: 'Fullstack Developer',
  tester: 'Tester',
  qa: 'QA/QC',
  pm: 'Project Manager',
  leader: 'Team Leader',
  designer: 'Designer',
  devops: 'DevOps',
};

const departmentMap: any = {
  it: 'IT',
  hr: 'Nhân sự (HR)',
  accounting: 'Kế toán',
  marketing: 'Marketing',
  sales: 'Kinh doanh',
  cs: 'Chăm sóc khách hàng',
  operation: 'Vận hành',
  rnd: 'R&D',
};

const statusMap: any = {
  probation: 'Thử việc',
  official: 'Đã ký HĐ',
  leave: 'Nghỉ phép',
  resigned: 'Thôi việc',
};

const statusColor: any = {
  probation: 'orange',
  official: 'green',
  leave: 'blue',
  resigned: 'red',
};

export default () => {
  const dispatch = useDispatch();
  const list = useSelector((state: any) => state.employee.list);

  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch({ type: 'employee/load' });
  }, []);

  const filtered = list
    .filter((i: any) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.id.includes(search)
    )
    .sort((a: any, b: any) => b.salary - a.salary);

  const columns = [
    { title: 'Mã', dataIndex: 'id' },
    { title: 'Tên', dataIndex: 'name' },

    {
      title: 'Chức vụ',
      dataIndex: 'position',
      render: (v: string) => positionMap[v] || v,
    },

    {
      title: 'Phòng ban',
      dataIndex: 'department',
      render: (v: string) => departmentMap[v] || v,
    },

    { title: 'Lương', dataIndex: 'salary' },

    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (v: string) => (
        <Tag color={statusColor[v]}>{statusMap[v]}</Tag>
      ),
    },

    {
      title: 'Action',
      render: (_: any, record: any) => (
        <>
          <Button
            onClick={() => {
              setEditing(record);
              setVisible(true);
            }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Bạn chắc chắn muốn xóa?"
            onConfirm={() =>
              dispatch({
                type: 'employee/remove',
                payload: record.id,
              })
            }
          >
            <Button danger style={{ marginLeft: 8 }}>
              Xóa
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      <Input
        placeholder="Tìm theo mã hoặc tên..."
        style={{ width: 300, marginBottom: 10 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Button
        type="primary"
        style={{ marginLeft: 10 }}
        onClick={() => {
          setEditing(null);
          setVisible(true);
        }}
      >
        Thêm nhân viên
      </Button>

      <Table rowKey="id" dataSource={filtered} columns={columns} />

      <EmployeeForm
        visible={visible}
        initialValues={editing}
        onCancel={() => setVisible(false)}
        onSubmit={(values: any) => {
          if (editing) {
            dispatch({
              type: 'employee/update',
              payload: { ...editing, ...values },
            });
          } else {
            const newId =
              Math.max(0, ...list.map((i: any) => Number(i.id))) + 1;

            dispatch({
              type: 'employee/save',
              payload: {
                ...values,
                id: newId.toString(),
              },
            });
          }
          setVisible(false);
        }}
      />
    </>
  );
};