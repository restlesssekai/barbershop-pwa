export type Salon = {
  id: string;
  name: string;
};

export type Master = {
  id: string;
  name: string;
};

export type Service = {
  id: string;
  name: string;
  price: number;
};

export type Booking = {
  id: string;
  master_id: string;
  service_id: string;
  client_name: string;
  client_phone: string;
  starts_at: string;
};
