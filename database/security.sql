-- Chạy từ thư mục database và truyền ApiPass, SparkPass cho sqlcmd.
-- Để tạo từng tài khoản riêng, chạy security_api.sql với ApiPass
-- hoặc security_spark.sql với SparkPass.

:ON ERROR EXIT

:r security_api.sql
:r security_spark.sql
