import { message } from 'antd';
import { Effect, Reducer } from 'umi';

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  salary: number;
  status: 'probation' | 'official' | 'leave' | 'resigned';
}

export interface EmployeeModelState {
  list: Employee[];
}

export interface EmployeeModelType {
  namespace: 'employee';
  state: EmployeeModelState;
  effects: {
    load: Effect;
    save: Effect;
    update: Effect;
    remove: Effect;
  };
  reducers: {
    setList: Reducer<EmployeeModelState>;
  };
}

const STORAGE_KEY = 'employees';

const EmployeeModel: EmployeeModelType = {
  namespace: 'employee',

  state: {
    list: [],
  },

  reducers: {
    setList(state, { payload }) {
      return { ...state!, list: payload };
    },
  },

  effects: {
    *load(_, { put }) {
      const data: Employee[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
      yield put({ type: 'setList', payload: data });
    },

    *save({ payload }, { put, select }) {
      const list: Employee[] = yield select(
        (state: any) => state.employee.list
      );

      const newList = [...list, payload];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      message.success('Thêm thành công');

      yield put({ type: 'setList', payload: newList });
    },

    *update({ payload }, { put, select }) {
      const list: Employee[] = yield select(
        (state: any) => state.employee.list
      );

      const newList = list.map((item) =>
        item.id === payload.id ? payload : item
      );

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      message.success('Cập nhật thành công');

      yield put({ type: 'setList', payload: newList });
    },

    *remove({ payload }, { put, select }) {
      const list: Employee[] = yield select(
        (state: any) => state.employee.list
      );

      const emp = list.find((i) => i.id === payload);

      if (!emp || !['probation', 'resigned'].includes(emp.status)) {
        message.error('Không thể xóa nhân viên này');
        return;
      }

      const newList = list.filter((i) => i.id !== payload);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      message.success('Xóa thành công');

      yield put({ type: 'setList', payload: newList });
    },
  },
};

export default EmployeeModel;