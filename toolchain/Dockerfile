FROM ubuntu:24.04
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends clang lld curl ca-certificates git >/dev/null
COPY install.sh /tmp/install.sh
RUN sh /tmp/install.sh --root /opt/blood && chmod -R a+rX /opt/blood
ENV PATH=/opt/blood/bin:/usr/lib/llvm-18/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin HOME=/tmp
