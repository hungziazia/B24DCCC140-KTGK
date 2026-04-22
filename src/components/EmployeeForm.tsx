import { Modal, Form, Input, Select, InputNumber } from 'antd';
import { useEffect } from 'react';

const { Option } = Select;

interface Props {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues?: any;
}

const positions = [
  { label: 'Developer', value: 'dev' },
  { label: 'Frontend Developer', value: 'frontend' },
  { label: 'Backend Developer', value: 'backend' },
  { label: 'Fullstack Developer', value: 'fullstack' },
  { label: 'Tester', value: 'tester' },
  { label: 'QA/QC', value: 'qa' },
  { label: 'Project Manager', value: 'pm' },
  { label: 'Team Leader', value: 'leader' },
  { label: 'Designer', value: 'designer' },
  { label: 'DevOps', value: 'devops' },
];

const departments = [
  { label: 'IT', value: 'it' },
  { label: 'Nhân sự (HR)', value: 'hr' },
  { label: 'Kế toán', value: 'accounting' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Kinh doanh', value: 'sales' },
  { label: 'Chăm sóc khách hàng', value: 'cs' },
  { label: 'Vận hành', value: 'operation' },
  { label: 'R&D', value: 'rnd' },
];

export default ({ visible, onCancel, onSubmit, initialValues }: Props) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(initialValues || {});
    }
  }, [visible, initialValues]);

  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then((values) => {
          onSubmit(values);
          form.resetFields();
        });
      }}
      title="Nhân viên"
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Họ tên"
          rules={[
            { required: true, message: 'Không được để trống' },
            { max: 50, message: 'Tối đa 50 ký tự' },
            {
              pattern: /^[a-zA-ZÀ-ỹ\s]+$/,
              message: 'Không chứa ký tự đặc biệt',
            },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="position"
          label="Chức vụ"
          rules={[{ required: true, message: 'Chọn chức vụ' }]}
        >
          <Select showSearch optionFilterProp="children">
            {positions.map((item) => (
              <Option key={item.value} value={item.value}>
                {item.label}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="department"
          label="Phòng ban"
          rules={[{ required: true, message: 'Chọn phòng ban' }]}
        >
          <Select showSearch optionFilterProp="children">
            {departments.map((item) => (
              <Option key={item.value} value={item.value}>
                {item.label}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="salary"
          label="Lương"
          rules={[{ required: true, message: 'Nhập lương' }]}
        >
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>

        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true, message: 'Chọn trạng thái' }]}
        >
          <Select>
            <Option value="probation">Thử việc</Option>
            <Option value="official">Đã ký HĐ</Option>
            <Option value="leave">Nghỉ phép</Option>
            <Option value="resigned">Thôi việc</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};